import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDeviceKey() {
  return ['device'] as const
}

export function getDeviceInvitesKey() {
  return ['device-invites'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPostureKey() {
  return ['posture'] as const
}

export function getTailnetKey() {
  return ['tailnet'] as const
}

export function getUserInvitesKey() {
  return ['user-invites'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getGetTailnetTailnetDevicesKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/devices', params] as const
}

export function useGetTailnetTailnetDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTailnetTailnetKey() {
  return ['tailnet', '/tailnet/{tailnet}', 'DELETE'] as const
}

export function useDeleteTailnetTailnet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tailnet>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTailnetTailnetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tailnet>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tailnet>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tailnet(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTailnetTailnetDeviceAttributesKey() {
  return ['tailnet', '/tailnet/{tailnet}/device-attributes', 'PATCH'] as const
}

export function usePatchTailnetTailnetDeviceAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTailnetTailnetDeviceAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['device-attributes'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceDeviceIdKey(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['device', '/device/{deviceId}', params, keyArgs] as const
}

export function useGetDeviceDeviceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceDeviceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDeviceDeviceIdKey() {
  return ['device', '/device/{deviceId}', 'DELETE'] as const
}

export function useDeleteDeviceDeviceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.device>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.device>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeviceDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.device>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.device>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.device>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.device>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceDeviceIdExpireKey() {
  return ['device', '/device/{deviceId}/expire', 'POST'] as const
}

export function usePostDeviceDeviceIdExpire<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.device>['expire']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['expire']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdExpireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.device>['expire']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['expire']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.device>['expire']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['expire']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).expire.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceDeviceIdRoutesKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceId}/routes', params] as const
}

export function useGetDeviceDeviceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['routes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdRoutesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceDeviceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['routes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdRoutesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeviceDeviceIdRoutesKey() {
  return ['device', '/device/{deviceId}/routes', 'POST'] as const
}

export function usePostDeviceDeviceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['routes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['routes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['routes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['routes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['routes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['routes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).routes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceDeviceIdAuthorizedKey() {
  return ['device', '/device/{deviceId}/authorized', 'POST'] as const
}

export function usePostDeviceDeviceIdAuthorized<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['authorized']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['authorized']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdAuthorizedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['authorized']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['authorized']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['authorized']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['authorized']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).authorized.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceDeviceIdNameKey() {
  return ['device', '/device/{deviceId}/name', 'POST'] as const
}

export function usePostDeviceDeviceIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['name']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['name']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['name']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['name']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['name']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['name']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceDeviceIdTagsKey() {
  return ['device', '/device/{deviceId}/tags', 'POST'] as const
}

export function usePostDeviceDeviceIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceDeviceIdKeyKey() {
  return ['device', '/device/{deviceId}/key', 'POST'] as const
}

export function usePostDeviceDeviceIdKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['key']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['key']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['key']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['key']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceDeviceIdIpKey() {
  return ['device', '/device/{deviceId}/ip', 'POST'] as const
}

export function usePostDeviceDeviceIdIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['ip']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['ip']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['ip']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['ip']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['ip']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['ip']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.device(params).ip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceDeviceIdAttributesKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceId}/attributes', params] as const
}

export function useGetDeviceDeviceIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceDeviceIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeviceDeviceIdAttributesAttributeKeyKey() {
  return ['device', '/device/{deviceId}/attributes/{attributeKey}', 'POST'] as const
}

export function usePostDeviceDeviceIdAttributesAttributeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  params2: Parameters<ReturnType<typeof client.device>['attributes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdAttributesAttributeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.device>['attributes']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .device(params)
          .attributes(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeviceDeviceIdAttributesAttributeKeyKey() {
  return ['device', '/device/{deviceId}/attributes/{attributeKey}', 'DELETE'] as const
}

export function useDeleteDeviceDeviceIdAttributesAttributeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  params2: Parameters<ReturnType<typeof client.device>['attributes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeviceDeviceIdAttributesAttributeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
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
              ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .device(params)
          .attributes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceDeviceIdDeviceInvitesKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceId}/device-invites', params] as const
}

export function useGetDeviceDeviceIdDeviceInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['device-invites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdDeviceInvitesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params)['device-invites'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceDeviceIdDeviceInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['device-invites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceIdDeviceInvitesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params)['device-invites'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeviceDeviceIdDeviceInvitesKey() {
  return ['device', '/device/{deviceId}/device-invites', 'POST'] as const
}

export function usePostDeviceDeviceIdDeviceInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDeviceIdDeviceInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .device(params)
          ['device-invites'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetUserInvitesKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/user-invites', params] as const
}

export function useGetTailnetTailnetUserInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetUserInvitesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params)['user-invites'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetUserInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetUserInvitesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params)['user-invites'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetUserInvitesKey() {
  return ['tailnet', '/tailnet/{tailnet}/user-invites', 'POST'] as const
}

export function usePostTailnetTailnetUserInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetUserInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['user-invites'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserInvitesUserInviteIdKey(
  params: Parameters<(typeof client)['user-invites']>[0],
) {
  return ['user-invites', '/user-invites/{userInviteId}', params] as const
}

export function useGetUserInvitesUserInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['user-invites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserInvitesUserInviteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user-invites'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserInvitesUserInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['user-invites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserInvitesUserInviteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user-invites'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserInvitesUserInviteIdKey() {
  return ['user-invites', '/user-invites/{userInviteId}', 'DELETE'] as const
}

export function useDeleteUserInvitesUserInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserInvitesUserInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['user-invites'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserInvitesUserInviteIdResendKey() {
  return ['user-invites', '/user-invites/{userInviteId}/resend', 'POST'] as const
}

export function usePostUserInvitesUserInviteIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserInvitesUserInviteIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['user-invites'](params).resend.post(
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

export function getGetDeviceInvitesDeviceInviteIdKey(
  params: Parameters<(typeof client)['device-invites']>[0],
) {
  return ['device-invites', '/device-invites/{deviceInviteId}', params] as const
}

export function useGetDeviceInvitesDeviceInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['device-invites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceInvitesDeviceInviteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-invites'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceInvitesDeviceInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['device-invites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceInvitesDeviceInviteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-invites'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDeviceInvitesDeviceInviteIdKey() {
  return ['device-invites', '/device-invites/{deviceInviteId}', 'DELETE'] as const
}

export function useDeleteDeviceInvitesDeviceInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeviceInvitesDeviceInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['device-invites'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeviceInvitesDeviceInviteIdResendKey() {
  return ['device-invites', '/device-invites/{deviceInviteId}/resend', 'POST'] as const
}

export function usePostDeviceInvitesDeviceInviteIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceInvitesDeviceInviteIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['device-invites'](params).resend.post(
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

export function getPostDeviceInvitesAcceptKey() {
  return ['device-invites', '/device-invites/-/accept', 'POST'] as const
}

export function usePostDeviceInvitesAccept<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[0]
      options?: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceInvitesAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[0]
        options?: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[0]
            options?: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['device-invites']['-'].accept.post(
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

export function getGetTailnetTailnetLoggingConfigurationKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/configuration', params] as const
}

export function useGetTailnetTailnetLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .logging.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .logging.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTailnetTailnetLoggingNetworkKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/network', params] as const
}

export function useGetTailnetTailnetLoggingNetwork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['network']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingNetworkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).logging.network.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetLoggingNetwork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['network']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingNetworkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).logging.network.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTailnetTailnetLoggingLogTypeStreamStatusKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream/status', params, params2] as const
}

export function useGetTailnetTailnetLoggingLogTypeStreamStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingLogTypeStreamStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .logging(params2)
          .stream.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetLoggingLogTypeStreamStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingLogTypeStreamStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .logging(params2)
          .stream.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTailnetTailnetLoggingLogTypeStreamKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream', params, params2] as const
}

export function useGetTailnetTailnetLoggingLogTypeStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingLogTypeStreamKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .logging(params2)
          .stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetLoggingLogTypeStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetLoggingLogTypeStreamKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .logging(params2)
          .stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTailnetTailnetLoggingLogTypeStreamKey() {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream', 'PUT'] as const
}

export function usePutTailnetTailnetLoggingLogTypeStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTailnetTailnetLoggingLogTypeStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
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
              ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .logging(params2)
          .stream.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTailnetTailnetLoggingLogTypeStreamKey() {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream', 'DELETE'] as const
}

export function useDeleteTailnetTailnetLoggingLogTypeStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTailnetTailnetLoggingLogTypeStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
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
              ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .logging(params2)
          .stream.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTailnetTailnetAwsExternalIdKey() {
  return ['tailnet', '/tailnet/{tailnet}/aws-external-id', 'POST'] as const
}

export function usePostTailnetTailnetAwsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetAwsExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['aws-external-id'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyKey() {
  return [
    'tailnet',
    '/tailnet/{tailnet}/aws-external-id/{id}/validate-aws-trust-policy',
    'POST',
  ] as const
}

export function usePostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tailnet>['aws-external-id']
        >['validate-aws-trust-policy']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tailnet>['aws-external-id']
            >['validate-aws-trust-policy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['aws-external-id']
          >['validate-aws-trust-policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['aws-external-id']
          >['validate-aws-trust-policy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tailnet>['aws-external-id']
            >['validate-aws-trust-policy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['aws-external-id']
          >['validate-aws-trust-policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['aws-external-id']
          >['validate-aws-trust-policy']['post']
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
                ReturnType<typeof client.tailnet>['aws-external-id']
              >['validate-aws-trust-policy']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.tailnet>['aws-external-id']
              >['validate-aws-trust-policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['aws-external-id'](params2)
          ['validate-aws-trust-policy'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetDnsNameserversKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/nameservers', params] as const
}

export function useGetTailnetTailnetDnsNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsNameserversKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.nameservers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetDnsNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsNameserversKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.nameservers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetDnsNameserversKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/nameservers', 'POST'] as const
}

export function usePostTailnetTailnetDnsNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetDnsNameserversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .dns.nameservers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetDnsPreferencesKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/preferences', params] as const
}

export function useGetTailnetTailnetDnsPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetDnsPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetDnsPreferencesKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/preferences', 'POST'] as const
}

export function usePostTailnetTailnetDnsPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetDnsPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .dns.preferences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetDnsSearchpathsKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/searchpaths', params] as const
}

export function useGetTailnetTailnetDnsSearchpaths<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsSearchpathsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.searchpaths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetDnsSearchpaths<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsSearchpathsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.searchpaths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetDnsSearchpathsKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/searchpaths', 'POST'] as const
}

export function usePostTailnetTailnetDnsSearchpaths<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetDnsSearchpathsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .dns.searchpaths.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetDnsSplitDnsKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', params] as const
}

export function useGetTailnetTailnetDnsSplitDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsSplitDnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns['split-dns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetDnsSplitDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsSplitDnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns['split-dns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTailnetTailnetDnsSplitDnsKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', 'PUT'] as const
}

export function usePutTailnetTailnetDnsSplitDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTailnetTailnetDnsSplitDnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .dns['split-dns'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTailnetTailnetDnsSplitDnsKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', 'PATCH'] as const
}

export function usePatchTailnetTailnetDnsSplitDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTailnetTailnetDnsSplitDnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .dns['split-dns'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetDnsConfigurationKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/configuration', params] as const
}

export function useGetTailnetTailnetDnsConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetDnsConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetDnsConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).dns.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetDnsConfigurationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/configuration', 'POST'] as const
}

export function usePostTailnetTailnetDnsConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetDnsConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tailnet>['dns']['configuration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .dns.configuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetKeysKey(
  params: Parameters<typeof client.tailnet>[0],
  options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tailnet', '/tailnet/{tailnet}/keys', params, keyArgs] as const
}

export function useGetTailnetTailnetKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetKeysKey() {
  return ['tailnet', '/tailnet/{tailnet}/keys', 'POST'] as const
}

export function usePostTailnetTailnetKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tailnet(params).keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetKeysKeyIdKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', params, params2] as const
}

export function useGetTailnetTailnetKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetKeysKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).keys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetKeysKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).keys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTailnetTailnetKeysKeyIdKey() {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', 'PUT'] as const
}

export function usePutTailnetTailnetKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTailnetTailnetKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .keys(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTailnetTailnetKeysKeyIdKey() {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', 'DELETE'] as const
}

export function useDeleteTailnetTailnetKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTailnetTailnetKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .keys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetAclKey(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tailnet', '/tailnet/{tailnet}/acl', params, keyArgs] as const
}

export function useGetTailnetTailnetAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetAclKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).acl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetAclKey() {
  return ['tailnet', '/tailnet/{tailnet}/acl', 'POST'] as const
}

export function usePostTailnetTailnetAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetAclKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tailnet(params).acl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTailnetTailnetAclPreviewKey() {
  return ['tailnet', '/tailnet/{tailnet}/acl/preview', 'POST'] as const
}

export function usePostTailnetTailnetAclPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetAclPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tailnet(params).acl.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTailnetTailnetAclValidateKey() {
  return ['tailnet', '/tailnet/{tailnet}/acl/validate', 'POST'] as const
}

export function usePostTailnetTailnetAclValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetAclValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .acl.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetPostureIntegrationsKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/posture/integrations', params] as const
}

export function useGetTailnetTailnetPostureIntegrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetPostureIntegrationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).posture.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetPostureIntegrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetPostureIntegrationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).posture.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetPostureIntegrationsKey() {
  return ['tailnet', '/tailnet/{tailnet}/posture/integrations', 'POST'] as const
}

export function usePostTailnetTailnetPostureIntegrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tailnet>['posture']['integrations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetPostureIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tailnet>['posture']['integrations']['post']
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
              ReturnType<typeof client.tailnet>['posture']['integrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tailnet>['posture']['integrations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .posture.integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostureIntegrationsIdKey(
  params: Parameters<typeof client.posture.integrations>[0],
) {
  return ['posture', '/posture/integrations/{id}', params] as const
}

export function useGetPostureIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.posture.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostureIntegrationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.posture.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostureIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.posture.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostureIntegrationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.posture.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePostureIntegrationsIdKey() {
  return ['posture', '/posture/integrations/{id}', 'DELETE'] as const
}

export function useDeletePostureIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePostureIntegrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.posture
          .integrations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPostureIntegrationsIdKey() {
  return ['posture', '/posture/integrations/{id}', 'PATCH'] as const
}

export function usePatchPostureIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPostureIntegrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.posture
          .integrations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetUsersKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/users', params] as const
}

export function useGetTailnetTailnetUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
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

export function getPostUsersUserIdRoleKey() {
  return ['users', '/users/{userId}/role', 'POST'] as const
}

export function usePostUsersUserIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['role']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['role']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['role']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['role']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['role']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['role']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).role.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdApproveKey() {
  return ['users', '/users/{userId}/approve', 'POST'] as const
}

export function usePostUsersUserIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdSuspendKey() {
  return ['users', '/users/{userId}/suspend', 'POST'] as const
}

export function usePostUsersUserIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).suspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdRestoreKey() {
  return ['users', '/users/{userId}/restore', 'POST'] as const
}

export function usePostUsersUserIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdDeleteKey() {
  return ['users', '/users/{userId}/delete', 'POST'] as const
}

export function usePostUsersUserIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetContactsKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/contacts', params] as const
}

export function useGetTailnetTailnetContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTailnetTailnetContactsContactTypeKey() {
  return ['tailnet', '/tailnet/{tailnet}/contacts/{contactType}', 'PATCH'] as const
}

export function usePatchTailnetTailnetContactsContactType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTailnetTailnetContactsContactTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .contacts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTailnetTailnetContactsContactTypeResendVerificationEmailKey() {
  return [
    'tailnet',
    '/tailnet/{tailnet}/contacts/{contactType}/resend-verification-email',
    'POST',
  ] as const
}

export function usePostTailnetTailnetContactsContactTypeResendVerificationEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tailnet>['contacts']
        >['resend-verification-email']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tailnet>['contacts']
            >['resend-verification-email']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['contacts']
          >['resend-verification-email']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['contacts']
          >['resend-verification-email']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetContactsContactTypeResendVerificationEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tailnet>['contacts']
            >['resend-verification-email']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['contacts']
          >['resend-verification-email']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.tailnet>['contacts']
          >['resend-verification-email']['post']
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
                ReturnType<typeof client.tailnet>['contacts']
              >['resend-verification-email']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.tailnet>['contacts']
              >['resend-verification-email']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .contacts(params2)
          ['resend-verification-email'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetWebhooksKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/webhooks', params] as const
}

export function useGetTailnetTailnetWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetWebhooksKey() {
  return ['tailnet', '/tailnet/{tailnet}/webhooks', 'POST'] as const
}

export function usePostTailnetTailnetWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tailnet(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksEndpointIdKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{endpointId}', params] as const
}

export function useGetWebhooksEndpointId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksEndpointId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksEndpointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebhooksEndpointIdKey() {
  return ['webhooks', '/webhooks/{endpointId}', 'DELETE'] as const
}

export function useDeleteWebhooksEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWebhooksEndpointIdKey() {
  return ['webhooks', '/webhooks/{endpointId}', 'PATCH'] as const
}

export function usePatchWebhooksEndpointId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWebhooksEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksEndpointIdTestKey() {
  return ['webhooks', '/webhooks/{endpointId}/test', 'POST'] as const
}

export function usePostWebhooksEndpointIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksEndpointIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksEndpointIdRotateKey() {
  return ['webhooks', '/webhooks/{endpointId}/rotate', 'POST'] as const
}

export function usePostWebhooksEndpointIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksEndpointIdRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetSettingsKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/settings', params] as const
}

export function useGetTailnetTailnetSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTailnetTailnetSettingsKey() {
  return ['tailnet', '/tailnet/{tailnet}/settings', 'PATCH'] as const
}

export function usePatchTailnetTailnetSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTailnetTailnetSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tailnet(params).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetServicesKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/services', params] as const
}

export function useGetTailnetTailnetServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTailnetTailnetServicesServiceNameKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}', params, params2] as const
}

export function useGetTailnetTailnetServicesServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesServiceNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).services(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetServicesServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesServiceNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params).services(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTailnetTailnetServicesServiceNameKey() {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}', 'PUT'] as const
}

export function usePutTailnetTailnetServicesServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTailnetTailnetServicesServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTailnetTailnetServicesServiceNameKey() {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}', 'DELETE'] as const
}

export function useDeleteTailnetTailnetServicesServiceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTailnetTailnetServicesServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetServicesServiceNameDevicesKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}/devices', params, params2] as const
}

export function useGetTailnetTailnetServicesServiceNameDevices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesServiceNameDevicesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetServicesServiceNameDevices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesServiceNameDevicesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    params,
    params2,
    params3,
  ] as const
}

export function useGetTailnetTailnetServicesServiceNameDeviceDeviceIdApproved<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
      >['approved']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .device(params3)
          .approved.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetServicesServiceNameDeviceDeviceIdApproved<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
      >['approved']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .device(params3)
          .approved.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedKey() {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    'POST',
  ] as const
}

export function usePostTailnetTailnetServicesServiceNameDeviceDeviceIdApproved<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
          >['approved']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
          >['approved']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
          >['approved']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
          >['approved']['post']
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
                ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
              >['approved']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
              >['approved']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          .services(params2)
          .device(params3)
          .approved.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetOauthAppsKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps', params] as const
}

export function useGetTailnetTailnetOauthApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetOauthAppsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params)['oauth-apps'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetOauthApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetOauthAppsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tailnet(params)['oauth-apps'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTailnetTailnetOauthAppsKey() {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps', 'POST'] as const
}

export function usePostTailnetTailnetOauthApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTailnetTailnetOauthAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['oauth-apps'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTailnetTailnetOauthAppsAppIdKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps/{appId}', params, params2] as const
}

export function useGetTailnetTailnetOauthAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetOauthAppsAppIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          ['oauth-apps'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTailnetTailnetOauthAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTailnetTailnetOauthAppsAppIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tailnet(params)
          ['oauth-apps'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTailnetTailnetOauthAppsAppIdKey() {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps/{appId}', 'PUT'] as const
}

export function usePutTailnetTailnetOauthAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTailnetTailnetOauthAppsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['oauth-apps'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTailnetTailnetOauthAppsAppIdKey() {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps/{appId}', 'DELETE'] as const
}

export function useDeleteTailnetTailnetOauthAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTailnetTailnetOauthAppsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']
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
              ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tailnet(params)
          ['oauth-apps'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationTailnetsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization}/tailnets', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationTailnets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationTailnetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).tailnets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationTailnets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationTailnetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).tailnets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationTailnetsKey() {
  return ['organizations', '/organizations/{organization}/tailnets', 'POST'] as const
}

export function usePostOrganizationsOrganizationTailnets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationTailnetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .tailnets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
