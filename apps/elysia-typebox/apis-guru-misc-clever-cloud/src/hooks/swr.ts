import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApplicationKey() {
  return ['application'] as const
}

export function getAuthorizeKey() {
  return ['authorize'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getGithubKey() {
  return ['github'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getLogsSocketKey() {
  return ['logs-socket'] as const
}

export function getNewsfeedsKey() {
  return ['newsfeeds'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOrganisationsKey() {
  return ['organisations'] as const
}

export function getPasswordForgottenKey() {
  return ['password_forgotten'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSelfKey() {
  return ['self'] as const
}

export function getSummaryKey() {
  return ['summary'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getVendorKey() {
  return ['vendor'] as const
}

export function getGetOpenapiKey() {
  return ['', '//openapi'] as const
}

export function useGetOpenapi<
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOpenapi<
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApplicationAppIdEnvironmentKey(
  params: Parameters<typeof client.application>[0],
  options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['application', '/application/{appId}/environment', params, keyArgs] as const
}

export function useGetApplicationAppIdEnvironment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.application>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApplicationAppIdEnvironmentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.application(params).environment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApplicationAppIdEnvironment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.application>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApplicationAppIdEnvironmentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.application(params).environment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApplicationAppIdEnvironmentKey() {
  return ['application', '/application/{appId}/environment', 'PUT'] as const
}

export function usePutApplicationAppIdEnvironment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.application>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
        options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApplicationAppIdEnvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
        options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
            options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .application(params)
          .environment.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthorizeKey() {
  return ['authorize', '/authorize', 'POST'] as const
}

export function usePostAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.authorize.post>[0]
      options?: Parameters<typeof client.authorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.authorize.post>[0]
        options?: Parameters<typeof client.authorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.authorize.post>[0]
            options?: Parameters<typeof client.authorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsEventSocketKey() {
  return ['events', '/events/event-socket'] as const
}

export function useGetEventsEventSocket<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.events)['event-socket']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsEventSocketKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events['event-socket'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsEventSocket<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.events)['event-socket']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsEventSocketKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events['event-socket'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubKey() {
  return ['github', '/github'] as const
}

export function useGetGithub<
  TError = Exclude<Awaited<ReturnType<typeof client.github.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithub<
  TError = Exclude<Awaited<ReturnType<typeof client.github.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubApplicationsKey() {
  return ['github', '/github/applications'] as const
}

export function useGetGithubApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.github.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubApplicationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.github.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubApplicationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubCallbackKey(
  options?: Parameters<typeof client.github.callback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/callback', keyArgs] as const
}

export function useGetGithubCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.github.callback.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.github.callback.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubEmailsKey() {
  return ['github', '/github/emails'] as const
}

export function useGetGithubEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.github.emails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubEmailsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.github.emails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubEmailsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubKeysKey() {
  return ['github', '/github/keys'] as const
}

export function useGetGithubKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.github.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.github.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubLinkKey(options?: Parameters<typeof client.github.link.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/link', keyArgs] as const
}

export function useGetGithubLink<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.link.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubLinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.link.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubLink<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.link.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubLinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.link.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGithubLinkKey() {
  return ['github', '/github/link', 'DELETE'] as const
}

export function useDeleteGithubLink<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.link.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.github.link.delete>[0]
      options?: Parameters<typeof client.github.link.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGithubLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.github.link.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.github.link.delete>[0]
        options?: Parameters<typeof client.github.link.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.github.link.delete>[0]
            options?: Parameters<typeof client.github.link.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.github.link.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGithubLoginKey(options?: Parameters<typeof client.github.login.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/login', keyArgs] as const
}

export function useGetGithubLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.github.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.github.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGithubRedeployKey() {
  return ['github', '/github/redeploy', 'POST'] as const
}

export function usePostGithubRedeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.github.redeploy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.redeploy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.github.redeploy.post>[0]
      options?: Parameters<typeof client.github.redeploy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGithubRedeployKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.github.redeploy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.github.redeploy.post>[0]
        options?: Parameters<typeof client.github.redeploy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.github.redeploy.post>[0]
            options?: Parameters<typeof client.github.redeploy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.github.redeploy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGithubSignupKey(options?: Parameters<typeof client.github.signup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/signup', keyArgs] as const
}

export function useGetGithubSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.signup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubSignupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.signup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.signup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubSignupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.signup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGithubSignupKey() {
  return ['github', '/github/signup', 'POST'] as const
}

export function usePostGithubSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.signup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.github.signup.post>[0]
      options?: Parameters<typeof client.github.signup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGithubSignupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.github.signup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.github.signup.post>[0]
        options?: Parameters<typeof client.github.signup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.github.signup.post>[0]
            options?: Parameters<typeof client.github.signup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.github.signup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGithubUsernameKey() {
  return ['github', '/github/username'] as const
}

export function useGetGithubUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.github.username.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.username.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubUsernameKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.username.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.github.username.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github.username.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGithubUsernameKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github.username.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsSocketAppIdKey(params: Parameters<(typeof client)['logs-socket']>[0]) {
  return ['logs-socket', '/logs-socket/{appId}', params] as const
}

export function useGetLogsSocketAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['logs-socket']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['logs-socket']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsSocketAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['logs-socket'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsSocketAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['logs-socket']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['logs-socket']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsSocketAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['logs-socket'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsDrainsKey() {
  return ['logs', '/logs/drains'] as const
}

export function useGetLogsDrains<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.drains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.drains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsDrainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.drains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsDrains<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.drains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.drains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsDrainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.drains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLogsDrainsDrainIdKey() {
  return ['logs', '/logs/drains/{drainId}', 'PUT'] as const
}

export function usePutLogsDrainsDrainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.drains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
        options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLogsDrainsDrainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
        options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.logs.drains(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsLogsChunkedAppIdKey(
  params: Parameters<(typeof client.logs)['logs-chunked']>[0],
  options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/logs-chunked/{appId}', params, keyArgs] as const
}

export function useGetLogsLogsChunkedAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.logs)['logs-chunked']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsLogsChunkedAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs['logs-chunked'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsLogsChunkedAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.logs)['logs-chunked']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsLogsChunkedAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs['logs-chunked'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsLogsSocketAppIdKey(
  params: Parameters<(typeof client.logs)['logs-socket']>[0],
  options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/logs-socket/{appId}', params, keyArgs] as const
}

export function useGetLogsLogsSocketAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.logs)['logs-socket']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsLogsSocketAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs['logs-socket'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsLogsSocketAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.logs)['logs-socket']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsLogsSocketAppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs['logs-socket'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsAppIdKey(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/{appId}', params, keyArgs] as const
}

export function useGetLogsAppId<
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
    enabled !== false
      ? customKey === undefined
        ? getGetLogsAppIdKey(params, clientOptions)
        : customKey
      : null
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

export function useImmutableGetLogsAppId<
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
    enabled !== false
      ? customKey === undefined
        ? getGetLogsAppIdKey(params, clientOptions)
        : customKey
      : null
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

export function getGetLogsAppIdDrainsKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{appId}/drains', params] as const
}

export function useGetLogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['drains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsAppIdDrainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).drains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['drains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsAppIdDrainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).drains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLogsAppIdDrainsKey() {
  return ['logs', '/logs/{appId}/drains', 'POST'] as const
}

export function usePostLogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogsAppIdDrainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.logs(params).drains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsAppIdDrainsIdOrUrlKey(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
) {
  return ['logs', '/logs/{appId}/drains/:idOrUrl', params, params2] as const
}

export function useGetLogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsAppIdDrainsIdOrUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).drains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsAppIdDrainsIdOrUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).drains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLogsAppIdDrainsIdOrUrlKey() {
  return ['logs', '/logs/{appId}/drains/:idOrUrl', 'DELETE'] as const
}

export function useDeleteLogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLogsAppIdDrainsIdOrUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .logs(params)
          .drains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsAppIdSseKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{appId}/sse', params] as const
}

export function useGetLogsAppIdSse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['sse']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsAppIdSseKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).sse.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsAppIdSse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['sse']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsAppIdSseKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).sse.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNewsfeedsBlogKey() {
  return ['newsfeeds', '/newsfeeds/blog'] as const
}

export function useGetNewsfeedsBlog<
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.newsfeeds.blog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewsfeedsBlogKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.newsfeeds.blog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNewsfeedsBlog<
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.newsfeeds.blog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewsfeedsBlogKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.newsfeeds.blog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNewsfeedsEngineeringKey() {
  return ['newsfeeds', '/newsfeeds/engineering'] as const
}

export function useGetNewsfeedsEngineering<
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.newsfeeds.engineering.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNewsfeedsEngineeringKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.newsfeeds.engineering.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNewsfeedsEngineering<
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.newsfeeds.engineering.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNewsfeedsEngineeringKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.newsfeeds.engineering.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsEmailhooksOwnerIdKey(
  params: Parameters<typeof client.notifications.emailhooks>[0],
) {
  return ['notifications', '/notifications/emailhooks/{ownerId}', params] as const
}

export function useGetNotificationsEmailhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsEmailhooksOwnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.emailhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsEmailhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsEmailhooksOwnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.emailhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsEmailhooksOwnerIdKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}', 'POST'] as const
}

export function usePostNotificationsEmailhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsEmailhooksOwnerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications
          .emailhooks(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNotificationsEmailhooksOwnerIdIdKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}/:id', 'PUT'] as const
}

export function usePutNotificationsEmailhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.emailhooks>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationsEmailhooksOwnerIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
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
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications
          .emailhooks(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationsEmailhooksOwnerIdIdKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}/:id', 'DELETE'] as const
}

export function useDeleteNotificationsEmailhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.emailhooks>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationsEmailhooksOwnerIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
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
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications
          .emailhooks(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsInfoEventsKey() {
  return ['notifications', '/notifications/info/events'] as const
}

export function useGetNotificationsInfoEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.info.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.info.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.info.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsInfoEventsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notifications.info.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.info.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsInfoEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.info.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.info.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.info.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsInfoEventsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notifications.info.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.info.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsInfoWebhookformatsKey() {
  return ['notifications', '/notifications/info/webhookformats'] as const
}

export function useGetNotificationsInfoWebhookformats<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.info.webhookformats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsInfoWebhookformatsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.info.webhookformats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsInfoWebhookformats<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.info.webhookformats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsInfoWebhookformatsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.info.webhookformats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsWebhooksOwnerIdKey(
  params: Parameters<typeof client.notifications.webhooks>[0],
) {
  return ['notifications', '/notifications/webhooks/{ownerId}', params] as const
}

export function useGetNotificationsWebhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsWebhooksOwnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsWebhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsWebhooksOwnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsWebhooksOwnerIdKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}', 'POST'] as const
}

export function usePostNotificationsWebhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsWebhooksOwnerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications
          .webhooks(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNotificationsWebhooksOwnerIdIdKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}/:id', 'PUT'] as const
}

export function usePutNotificationsWebhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.webhooks>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationsWebhooksOwnerIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[1]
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
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications
          .webhooks(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationsWebhooksOwnerIdIdKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}/:id', 'DELETE'] as const
}

export function useDeleteNotificationsWebhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.webhooks>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationsWebhooksOwnerIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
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
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications
          .webhooks(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthAccessTokenKey() {
  return ['oauth', '/oauth/access_token', 'POST'] as const
}

export function usePostOauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.access_token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth.access_token.post>[0]
      options?: Parameters<typeof client.oauth.access_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthAccessTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.access_token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth.access_token.post>[0]
        options?: Parameters<typeof client.oauth.access_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth.access_token.post>[0]
            options?: Parameters<typeof client.oauth.access_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.access_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthAccessTokenQueryKey() {
  return ['oauth', '/oauth/access_token_query', 'POST'] as const
}

export function usePostOauthAccessTokenQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token_query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth.access_token_query.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth.access_token_query.post>[0]
      options?: Parameters<typeof client.oauth.access_token_query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthAccessTokenQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.oauth.access_token_query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth.access_token_query.post>[0]
        options?: Parameters<typeof client.oauth.access_token_query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth.access_token_query.post>[0]
            options?: Parameters<typeof client.oauth.access_token_query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.access_token_query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauthAuthorizeKey(
  options?: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function useGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauthAuthorizeKey() {
  return ['oauth', '/oauth/authorize', 'POST'] as const
}

export function usePostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth.authorize.post>[0]
      options?: Parameters<typeof client.oauth.authorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth.authorize.post>[0]
        options?: Parameters<typeof client.oauth.authorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth.authorize.post>[0]
            options?: Parameters<typeof client.oauth.authorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthRequestTokenKey() {
  return ['oauth', '/oauth/request_token', 'POST'] as const
}

export function usePostOauthRequestToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.request_token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth.request_token.post>[0]
      options?: Parameters<typeof client.oauth.request_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRequestTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.request_token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth.request_token.post>[0]
        options?: Parameters<typeof client.oauth.request_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth.request_token.post>[0]
            options?: Parameters<typeof client.oauth.request_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.request_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthRequestTokenQueryKey() {
  return ['oauth', '/oauth/request_token_query', 'POST'] as const
}

export function usePostOauthRequestTokenQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.request_token_query.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth.request_token_query.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth.request_token_query.post>[0]
      options?: Parameters<typeof client.oauth.request_token_query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRequestTokenQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.oauth.request_token_query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth.request_token_query.post>[0]
        options?: Parameters<typeof client.oauth.request_token_query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth.request_token_query.post>[0]
            options?: Parameters<typeof client.oauth.request_token_query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.request_token_query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauthRightsKey() {
  return ['oauth', '/oauth/rights'] as const
}

export function useGetOauthRights<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.rights.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth.rights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauthRightsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.rights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthRights<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.rights.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth.rights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauthRightsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.rights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsKey(options?: Parameters<typeof client.organisations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations', keyArgs] as const
}

export function useGetOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organisations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organisations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsKey() {
  return ['organisations', '/organisations', 'POST'] as const
}

export function usePostOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organisations.post>[0]
      options?: Parameters<typeof client.organisations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organisations.post>[0]
        options?: Parameters<typeof client.organisations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organisations.post>[0]
            options?: Parameters<typeof client.organisations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdKey(params: Parameters<typeof client.organisations>[0]) {
  return ['organisations', '/organisations/{id}', params] as const
}

export function useGetOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdKey() {
  return ['organisations', '/organisations/{id}', 'PUT'] as const
}

export function usePutOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdKey() {
  return ['organisations', '/organisations/{id}', 'DELETE'] as const
}

export function useDeleteOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/addonproviders', params] as const
}

export function useGetOrganisationsIdAddonproviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).addonproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonproviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).addonproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonprovidersKey() {
  return ['organisations', '/organisations/{id}/addonproviders', 'POST'] as const
}

export function usePostOrganisationsIdAddonproviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonprovidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['addonproviders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersProviderIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdAddonprovidersProviderIdKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}', 'PUT'] as const
}

export function usePutOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdAddonprovidersProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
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
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdAddonprovidersProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersProviderIdFeaturesKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonprovidersProviderIdFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdFeaturesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonprovidersProviderIdFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdFeaturesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonprovidersProviderIdFeaturesKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features',
    'POST',
  ] as const
}

export function usePostOrganisationsIdAddonprovidersProviderIdFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['addonproviders']
            >['features']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonprovidersProviderIdFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['addonproviders']
            >['features']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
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
                ReturnType<typeof client.organisations>['addonproviders']
              >['features']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['features']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .features.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .features(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersProviderIdPlansKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonprovidersProviderIdPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdPlansKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonprovidersProviderIdPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdPlansKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonprovidersProviderIdPlansKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}/plans', 'POST'] as const
}

export function usePostOrganisationsIdAddonprovidersProviderIdPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonprovidersProviderIdPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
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
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    'PUT',
  ] as const
}

export function usePutOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['put']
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
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    'PUT',
  ] as const
}

export function usePutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['features']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['features']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['put']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans(params3)
          .features(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['features']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['features']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['features']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['delete']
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
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .plans(params3)
          .features(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersProviderIdSsoKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/sso',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonprovidersProviderIdSso<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdSsoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonprovidersProviderIdSso<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdSsoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonprovidersProviderIdTagsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/tags',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonprovidersProviderIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonprovidersProviderIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonprovidersProviderIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonprovidersProviderIdTestersKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/testers',
    'POST',
  ] as const
}

export function usePostOrganisationsIdAddonprovidersProviderIdTesters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonprovidersProviderIdTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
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
                ReturnType<typeof client.organisations>['addonproviders']
              >['testers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['testers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addonproviders(params2)
          .testers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsKey(params: Parameters<typeof client.organisations>[0]) {
  return ['organisations', '/organisations/{id}/addons', params] as const
}

export function useGetOrganisationsIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonsKey() {
  return ['organisations', '/organisations/{id}/addons', 'POST'] as const
}

export function usePostOrganisationsIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonsPreordersKey() {
  return ['organisations', '/organisations/{id}/addons/preorders', 'POST'] as const
}

export function usePostOrganisationsIdAddonsPreorders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addons']['preorders']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['addons']['preorders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonsPreordersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['addons']['preorders']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['addons']['preorders']['post']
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
              ReturnType<typeof client.organisations>['addons']['preorders']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['addons']['preorders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons.preorders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}', params, params2] as const
}

export function useGetOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdAddonsAddonIdKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}', 'PUT'] as const
}

export function usePutOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdAddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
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
              ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdAddonsAddonIdKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdAddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdApplicationsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/applications',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonsAddonIdApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdApplicationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdApplicationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdEnvKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}/env', params, params2] as const
}

export function useGetOrganisationsIdAddonsAddonIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdInstancesKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/instances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOrganisationsIdAddonsAddonIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdInstancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdInstancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdInstancesInstanceIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrganisationsIdAddonsAddonIdInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdInstancesInstanceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .instances(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdInstancesInstanceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .instances(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdMigrationsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/migrations',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdAddonsAddonIdMigrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdMigrationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .migrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdMigrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdMigrationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .migrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdAddonsAddonIdMigrationsKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/migrations', 'POST'] as const
}

export function usePostOrganisationsIdAddonsAddonIdMigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdAddonsAddonIdMigrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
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
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .migrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdMigrationsMigrationIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrganisationsIdAddonsAddonIdMigrationsMigrationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdMigrationsMigrationIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .migrations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdMigrationsMigrationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdMigrationsMigrationIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .migrations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdSsoKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}/sso', params, params2] as const
}

export function useGetOrganisationsIdAddonsAddonIdSso<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdSsoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdSso<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdSsoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdAddonsAddonIdTagsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags', params, params2] as const
}

export function useGetOrganisationsIdAddonsAddonIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdAddonsAddonIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdAddonsAddonIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdAddonsAddonIdTagsTagKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags/{tag}', 'PUT'] as const
}

export function usePutOrganisationsIdAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdAddonsAddonIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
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
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .tags(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdAddonsAddonIdTagsTagKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags/{tag}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdAddonsAddonIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .addons(params2)
          .tags(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/applications', params] as const
}

export function useGetOrganisationsIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdApplicationsKey() {
  return ['organisations', '/organisations/{id}/applications', 'POST'] as const
}

export function usePostOrganisationsIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return ['organisations', '/organisations/{id}/applications/{appId}', params, params2] as const
}

export function useGetOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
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
              ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdAddonsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdAddonsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdAddonsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdApplicationsAppIdAddonsKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/addons', 'POST'] as const
}

export function usePostOrganisationsIdApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdApplicationsAppIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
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
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdAddonsEnvKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons/env',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdAddonsEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['addons']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdAddonsEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['addons']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .addons.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdAddonsEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['addons']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdAddonsEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['addons']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .addons.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons/{addonId}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .addons(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdBranchKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/branch', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppIdBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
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
              ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .branch.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdBranchesKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/branches',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdBranches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdBranchesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdBranches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdBranchesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdBuildflavorKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/buildflavor', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppIdBuildflavor<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['buildflavor']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdBuildflavorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['buildflavor']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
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
                ReturnType<typeof client.organisations>['applications']
              >['buildflavor']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['buildflavor']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .buildflavor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdDependenciesKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDependenciesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDependenciesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdDependenciesEnvKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/env',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdDependenciesEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['dependencies']['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDependenciesEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependencies.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdDependenciesEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['dependencies']['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDependenciesEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['dependencies']['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependencies.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    'PUT',
  ] as const
}

export function usePutOrganisationsIdApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['put']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependencies(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependencies(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdDependentsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependents',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdDependents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDependentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdDependents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDependentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .dependents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdDeploymentsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDeploymentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDeploymentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .deployments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .deployments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
            >['instances']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['instances']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['instances']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
            >['instances']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['instances']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['instances']['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
              >['instances']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .deployments(params3)
          .instances.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdEnvKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return ['organisations', '/organisations/{id}/applications/{appId}/env', params, params2] as const
}

export function useGetOrganisationsIdApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdEnvKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/env', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdEnvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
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
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .env.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdEnvEnvNameKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/env/{envName}', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdEnvEnvNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['put']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .env(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/env/{envName}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .env(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdExposedEnvKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/exposed_env',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['exposed_env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdExposedEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['exposed_env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .exposed_env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['exposed_env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdExposedEnvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['exposed_env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .exposed_env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdExposedEnvKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/exposed_env', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['exposed_env']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdExposedEnvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['exposed_env']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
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
                ReturnType<typeof client.organisations>['applications']
              >['exposed_env']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['exposed_env']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .exposed_env.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdInstancesKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/instances',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdInstancesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdInstancesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdApplicationsAppIdInstancesKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/instances', 'POST'] as const
}

export function usePostOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdApplicationsAppIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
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
                ReturnType<typeof client.organisations>['applications']
              >['instances']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .instances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdInstancesKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/instances', 'DELETE'] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['instances']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['instances']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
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
                ReturnType<typeof client.organisations>['applications']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .instances.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdInstancesInstanceIdKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/instances/{instanceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdInstancesInstanceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .instances(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdInstancesInstanceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .instances(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdTagsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/tags',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdTagsTagKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/tags/{tag}', 'PUT'] as const
}

export function usePutOrganisationsIdApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['put']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .tags(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdTagsTagKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/tags/{tag}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .tags(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdVhostsKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdVhosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdVhostsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdVhosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdVhostsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdApplicationsAppIdVhostsFavouriteKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['vhosts']['favourite']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdVhostsFavouriteKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts.favourite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['vhosts']['favourite']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdApplicationsAppIdVhostsFavouriteKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts.favourite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdVhostsFavouriteKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    'PUT',
  ] as const
}

export function usePutOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdVhostsFavouriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['put']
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
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts.favourite.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organisations>['applications']
            >['vhosts']['favourite']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['delete']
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
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts.favourite.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganisationsIdApplicationsAppIdVhostsDomainKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    'PUT',
  ] as const
}

export function usePutOrganisationsIdApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdApplicationsAppIdVhostsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['put']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdApplicationsAppIdVhostsDomainKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    'DELETE',
  ] as const
}

export function useDeleteOrganisationsIdApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdApplicationsAppIdVhostsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['delete']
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
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .applications(params2)
          .vhosts(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganisationsIdAvatarKey() {
  return ['organisations', '/organisations/{id}/avatar', 'PUT'] as const
}

export function usePutOrganisationsIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organisations(params).avatar.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdConsumersKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/consumers', params] as const
}

export function useGetOrganisationsIdConsumers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['consumers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).consumers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdConsumers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['consumers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).consumers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdConsumersKey() {
  return ['organisations', '/organisations/{id}/consumers', 'POST'] as const
}

export function usePostOrganisationsIdConsumers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdConsumersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .consumers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdConsumersKeyKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
) {
  return ['organisations', '/organisations/{id}/consumers/{key}', params, params2] as const
}

export function useGetOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumersKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .consumers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumersKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .consumers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdConsumersKeyKey() {
  return ['organisations', '/organisations/{id}/consumers/{key}', 'PUT'] as const
}

export function usePutOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdConsumersKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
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
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .consumers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdConsumersKeyKey() {
  return ['organisations', '/organisations/{id}/consumers/{key}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdConsumersKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .consumers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdConsumersKeySecretKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
) {
  return ['organisations', '/organisations/{id}/consumers/{key}/secret', params, params2] as const
}

export function useGetOrganisationsIdConsumersKeySecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumersKeySecretKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .consumers(params2)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdConsumersKeySecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumersKeySecretKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .consumers(params2)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdConsumptionsKey(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations/{id}/consumptions', params, keyArgs] as const
}

export function useGetOrganisationsIdConsumptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).consumptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdConsumptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdConsumptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).consumptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdCreditsKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/credits', params] as const
}

export function useGetOrganisationsIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdCreditsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdCreditsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdDeploymentsKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/deployments', params] as const
}

export function useGetOrganisationsIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdDeploymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdDeploymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdInstancesKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/instances', params] as const
}

export function useGetOrganisationsIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdMembersKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/members', params] as const
}

export function useGetOrganisationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organisations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdMembersKey() {
  return ['organisations', '/organisations/{id}/members', 'POST'] as const
}

export function usePostOrganisationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganisationsIdMembersUserIdKey() {
  return ['organisations', '/organisations/{id}/members/{userId}', 'PUT'] as const
}

export function usePutOrganisationsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['members']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['members']>['put']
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
              ReturnType<ReturnType<typeof client.organisations>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .members(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdMembersUserIdKey() {
  return ['organisations', '/organisations/{id}/members/{userId}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentInfoKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payment-info', params] as const
}

export function useGetOrganisationsIdPaymentInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payment-info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['payment-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payment-info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          ['payment-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsBillingsKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/billings', params] as const
}

export function useGetOrganisationsIdPaymentsBillings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsBillingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsBillings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsBillingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdPaymentsBillingsKey() {
  return ['organisations', '/organisations/{id}/payments/billings', 'POST'] as const
}

export function usePostOrganisationsIdPaymentsBillings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organisations>['payments']['billings']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['billings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdPaymentsBillingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organisations>['payments']['billings']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['billings']['post']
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
              ReturnType<typeof client.organisations>['payments']['billings']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['billings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsBillingsUnpaidKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/billings/unpaid', params] as const
}

export function useGetOrganisationsIdPaymentsBillingsUnpaid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsBillingsUnpaidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings.unpaid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsBillingsUnpaid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsBillingsUnpaidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings.unpaid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsBillingsBidKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
) {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', params, params2] as const
}

export function useGetOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsBillingsBidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsBillingsBidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdPaymentsBillingsBidKey() {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', 'PUT'] as const
}

export function usePutOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdPaymentsBillingsBidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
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
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdPaymentsBillingsBidKey() {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdPaymentsBillingsBidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.billings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsFullpricePriceKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/payments/fullprice/{price}',
    params,
    params2,
  ] as const
}

export function useGetOrganisationsIdPaymentsFullpricePrice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsFullpricePriceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.fullprice(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsFullpricePrice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsFullpricePriceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.fullprice(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsMethodsKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/methods', params] as const
}

export function useGetOrganisationsIdPaymentsMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsMethodsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsMethodsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganisationsIdPaymentsMethodsKey() {
  return ['organisations', '/organisations/{id}/payments/methods', 'POST'] as const
}

export function usePostOrganisationsIdPaymentsMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['methods']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganisationsIdPaymentsMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['methods']['post']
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
              ReturnType<typeof client.organisations>['payments']['methods']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsMethodsDefaultKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/methods/default', params] as const
}

export function useGetOrganisationsIdPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsMethodsDefaultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsMethodsDefaultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdPaymentsMethodsDefaultKey() {
  return ['organisations', '/organisations/{id}/payments/methods/default', 'PUT'] as const
}

export function usePutOrganisationsIdPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdPaymentsMethodsDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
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
              ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods.default.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganisationsIdPaymentsMethodsMIdKey() {
  return ['organisations', '/organisations/{id}/payments/methods/{mId}', 'DELETE'] as const
}

export function useDeleteOrganisationsIdPaymentsMethodsMId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdPaymentsMethodsMIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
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
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.methods(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsMonthlyinvoiceKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/monthlyinvoice', params] as const
}

export function useGetOrganisationsIdPaymentsMonthlyinvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsMonthlyinvoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.monthlyinvoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsMonthlyinvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsMonthlyinvoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.monthlyinvoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditKey() {
  return ['organisations', '/organisations/{id}/payments/monthlyinvoice/maxcredit', 'PUT'] as const
}

export function usePutOrganisationsIdPaymentsMonthlyinvoiceMaxcredit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.organisations
            >['payments']['monthlyinvoice']['maxcredit']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.organisations
            >['payments']['monthlyinvoice']['maxcredit']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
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
                typeof client.organisations
              >['payments']['monthlyinvoice']['maxcredit']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.organisations
              >['payments']['monthlyinvoice']['maxcredit']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.monthlyinvoice.maxcredit.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganisationsIdPaymentsRecurringKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/recurring', params] as const
}

export function useGetOrganisationsIdPaymentsRecurring<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['recurring']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsRecurringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.recurring.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganisationsIdPaymentsRecurring<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['recurring']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganisationsIdPaymentsRecurringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organisations(params)
          .payments.recurring.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganisationsIdPaymentsRecurringKey() {
  return ['organisations', '/organisations/{id}/payments/recurring', 'DELETE'] as const
}

export function useDeleteOrganisationsIdPaymentsRecurring<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organisations>['payments']['recurring']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['recurring']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganisationsIdPaymentsRecurringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.organisations>['payments']['recurring']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organisations>['payments']['recurring']['delete']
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
              ReturnType<typeof client.organisations>['payments']['recurring']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['recurring']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organisations(params)
          .payments.recurring.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPasswordForgottenKey() {
  return ['password_forgotten', '/password_forgotten'] as const
}

export function useGetPasswordForgotten<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.password_forgotten.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.password_forgotten.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPasswordForgottenKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.password_forgotten.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.password_forgotten.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPasswordForgotten<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.password_forgotten.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.password_forgotten.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPasswordForgottenKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.password_forgotten.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.password_forgotten.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPasswordForgottenKey() {
  return ['password_forgotten', '/password_forgotten', 'POST'] as const
}

export function usePostPasswordForgotten<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.password_forgotten.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.password_forgotten.post>[0]
      options?: Parameters<typeof client.password_forgotten.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPasswordForgottenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.password_forgotten.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.password_forgotten.post>[0]
        options?: Parameters<typeof client.password_forgotten.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.password_forgotten.post>[0]
            options?: Parameters<typeof client.password_forgotten.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.password_forgotten.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPasswordForgottenKeyKey(
  params: Parameters<typeof client.password_forgotten>[0],
) {
  return ['password_forgotten', '/password_forgotten/{key}', params] as const
}

export function useGetPasswordForgottenKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.password_forgotten>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.password_forgotten>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPasswordForgottenKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.password_forgotten(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPasswordForgottenKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.password_forgotten>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.password_forgotten>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPasswordForgottenKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.password_forgotten(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPasswordForgottenKeyKey() {
  return ['password_forgotten', '/password_forgotten/{key}', 'POST'] as const
}

export function usePostPasswordForgottenKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.password_forgotten>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
        options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPasswordForgottenKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
        options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
            options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.password_forgotten(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsAssetsPayButtonTokenButtonPngKey(
  params: Parameters<typeof client.payments.assets.pay_button>[0],
) {
  return ['payments', '/payments/assets/pay_button/{token}/button.png', params] as const
}

export function useGetPaymentsAssetsPayButtonTokenButtonPng<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.assets.pay_button>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsAssetsPayButtonTokenButtonPngKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.assets
          .pay_button(params)
          ['button.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsAssetsPayButtonTokenButtonPng<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.assets.pay_button>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsAssetsPayButtonTokenButtonPngKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.assets
          .pay_button(params)
          ['button.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentsCouponsNameKey(
  params: Parameters<typeof client.payments.coupons>[0],
) {
  return ['payments', '/payments/coupons/{name}', params] as const
}

export function useGetPaymentsCouponsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.coupons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments.coupons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsCouponsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.coupons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsCouponsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.coupons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments.coupons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsCouponsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.coupons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentsProvidersKey() {
  return ['payments', '/payments/providers'] as const
}

export function useGetPaymentsProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payments.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPaymentsProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.payments.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payments.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPaymentsProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.payments.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentsTokensStripeKey() {
  return ['payments', '/payments/tokens/stripe'] as const
}

export function useGetPaymentsTokensStripe<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payments.tokens.stripe.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsTokensStripeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.tokens.stripe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsTokensStripe<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payments.tokens.stripe.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsTokensStripeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.tokens.stripe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentsBidEndStripeKey() {
  return ['payments', '/payments/{bid}/end/stripe', 'POST'] as const
}

export function usePostPaymentsBidEndStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsBidEndStripeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments(params).end.stripe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductsAddonprovidersKey() {
  return ['products', '/products/addonproviders'] as const
}

export function useGetProductsAddonproviders<
  TError = Exclude<Awaited<ReturnType<typeof client.products.addonproviders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.products.addonproviders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.addonproviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsAddonprovidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.products.addonproviders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.addonproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsAddonproviders<
  TError = Exclude<Awaited<ReturnType<typeof client.products.addonproviders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.products.addonproviders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.addonproviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsAddonprovidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.products.addonproviders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.addonproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsAddonprovidersProviderIdKey(
  params: Parameters<typeof client.products.addonproviders>[0],
) {
  return ['products', '/products/addonproviders/{provider_id}', params] as const
}

export function useGetProductsAddonprovidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.addonproviders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsAddonprovidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.addonproviders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsAddonprovidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.addonproviders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsAddonprovidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.addonproviders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsAddonprovidersProviderIdVersionsKey(
  params: Parameters<typeof client.products.addonproviders>[0],
) {
  return ['products', '/products/addonproviders/{provider_id}/versions', params] as const
}

export function useGetProductsAddonprovidersProviderIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.addonproviders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsAddonprovidersProviderIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products
          .addonproviders(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsAddonprovidersProviderIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.addonproviders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsAddonprovidersProviderIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products
          .addonproviders(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsCountriesKey() {
  return ['products', '/products/countries'] as const
}

export function useGetProductsCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.products.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsCountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.products.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsCountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsCountrycodesKey() {
  return ['products', '/products/countrycodes'] as const
}

export function useGetProductsCountrycodes<
  TError = Exclude<Awaited<ReturnType<typeof client.products.countrycodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.countrycodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.countrycodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsCountrycodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.products.countrycodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.countrycodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsCountrycodes<
  TError = Exclude<Awaited<ReturnType<typeof client.products.countrycodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.countrycodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.countrycodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsCountrycodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.products.countrycodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.countrycodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsInstancesKey(
  options?: Parameters<typeof client.products.instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/instances', keyArgs] as const
}

export function useGetProductsInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.products.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.products.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsMfaKindsKey() {
  return ['products', '/products/mfa_kinds'] as const
}

export function useGetProductsMfaKinds<
  TError = Exclude<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.mfa_kinds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsMfaKindsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.mfa_kinds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsMfaKinds<
  TError = Exclude<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.mfa_kinds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsMfaKindsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.mfa_kinds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsPackagesKey(
  options?: Parameters<typeof client.products.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/packages', keyArgs] as const
}

export function useGetProductsPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.products.packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsPackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.products.packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsPackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsPricesKey() {
  return ['products', '/products/prices'] as const
}

export function useGetProductsPrices<
  TError = Exclude<Awaited<ReturnType<typeof client.products.prices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.prices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsPricesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.prices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsPrices<
  TError = Exclude<Awaited<ReturnType<typeof client.products.prices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.prices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsPricesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.prices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsZonesKey() {
  return ['products', '/products/zones'] as const
}

export function useGetProductsZones<
  TError = Exclude<Awaited<ReturnType<typeof client.products.zones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.zones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsZonesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.zones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsZones<
  TError = Exclude<Awaited<ReturnType<typeof client.products.zones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.zones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsZonesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.zones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfKey() {
  return ['self', '/self'] as const
}

export function useGetSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetSelfKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetSelfKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfKey() {
  return ['self', '/self', 'PUT'] as const
}

export function usePutSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.put>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.self.put>[0]; options?: Parameters<typeof client.self.put>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.self.put>[0]
        options?: Parameters<typeof client.self.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.self.put>[0]
            options?: Parameters<typeof client.self.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfKey() {
  return ['self', '/self', 'DELETE'] as const
}

export function useDeleteSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.delete>[0]
      options?: Parameters<typeof client.self.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.delete>[0]
        options?: Parameters<typeof client.self.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.delete>[0]
            options?: Parameters<typeof client.self.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfAddonsKey() {
  return ['self', '/self/addons'] as const
}

export function useGetSelfAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.addons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfAddonsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.addons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfAddonsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfAddonsKey() {
  return ['self', '/self/addons', 'POST'] as const
}

export function usePostSelfAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.addons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.self.addons.post>[0]
      options?: Parameters<typeof client.self.addons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.addons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.self.addons.post>[0]
        options?: Parameters<typeof client.self.addons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.self.addons.post>[0]
            options?: Parameters<typeof client.self.addons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSelfAddonsPreordersKey() {
  return ['self', '/self/addons/preorders', 'POST'] as const
}

export function usePostSelfAddonsPreorders<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.preorders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.addons.preorders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.self.addons.preorders.post>[0]
      options?: Parameters<typeof client.self.addons.preorders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfAddonsPreordersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.self.addons.preorders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.self.addons.preorders.post>[0]
        options?: Parameters<typeof client.self.addons.preorders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.self.addons.preorders.post>[0]
            options?: Parameters<typeof client.self.addons.preorders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.addons.preorders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfAddonsAddonIdKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}', params] as const
}

export function useGetSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfAddonsAddonIdKey() {
  return ['self', '/self/addons/{addonId}', 'PUT'] as const
}

export function usePutSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfAddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.addons(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfAddonsAddonIdKey() {
  return ['self', '/self/addons/{addonId}', 'DELETE'] as const
}

export function useDeleteSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfAddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.addons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfAddonsAddonIdApplicationsKey(
  params: Parameters<typeof client.self.addons>[0],
) {
  return ['self', '/self/addons/{addonId}/applications', params] as const
}

export function useGetSelfAddonsAddonIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdApplicationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfAddonsAddonIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdApplicationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfAddonsAddonIdEnvKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}/env', params] as const
}

export function useGetSelfAddonsAddonIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfAddonsAddonIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfAddonsAddonIdPlanKey() {
  return ['self', '/self/addons/{addonId}/plan', 'PUT'] as const
}

export function usePutSelfAddonsAddonIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfAddonsAddonIdPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.addons(params).plan.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfAddonsAddonIdSsoKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}/sso', params] as const
}

export function useGetSelfAddonsAddonIdSso<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['sso']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdSsoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfAddonsAddonIdSso<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['sso']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdSsoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).sso.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfAddonsAddonIdTagsKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}/tags', params] as const
}

export function useGetSelfAddonsAddonIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfAddonsAddonIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.addons>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfAddonsAddonIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.addons(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfAddonsAddonIdTagsTagKey() {
  return ['self', '/self/addons/{addonId}/tags/{tag}', 'PUT'] as const
}

export function usePutSelfAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  params2: Parameters<ReturnType<typeof client.self.addons>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfAddonsAddonIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .addons(params)
          .tags(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfAddonsAddonIdTagsTagKey() {
  return ['self', '/self/addons/{addonId}/tags/{tag}', 'DELETE'] as const
}

export function useDeleteSelfAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  params2: Parameters<ReturnType<typeof client.self.addons>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfAddonsAddonIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .addons(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsKey() {
  return ['self', '/self/applications'] as const
}

export function useGetSelfApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfApplicationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfApplicationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfApplicationsKey() {
  return ['self', '/self/applications', 'POST'] as const
}

export function usePostSelfApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.applications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.self.applications.post>[0]
      options?: Parameters<typeof client.self.applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.applications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.self.applications.post>[0]
        options?: Parameters<typeof client.self.applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.self.applications.post>[0]
            options?: Parameters<typeof client.self.applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}', params] as const
}

export function useGetSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdKey() {
  return ['self', '/self/applications/{appId}', 'PUT'] as const
}

export function usePutSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.applications(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdKey() {
  return ['self', '/self/applications/{appId}', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.applications(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdAddonsKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/addons', params] as const
}

export function useGetSelfApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfApplicationsAppIdAddonsKey() {
  return ['self', '/self/applications/{appId}/addons', 'POST'] as const
}

export function usePostSelfApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfApplicationsAppIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdAddonsEnvKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/addons/env', params] as const
}

export function useGetSelfApplicationsAppIdAddonsEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdAddonsEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).addons.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdAddonsEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdAddonsEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).addons.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdAddonsAddonIdKey() {
  return ['self', '/self/applications/{appId}/addons/{addonId}', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdAddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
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
              ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .addons(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdBranchKey() {
  return ['self', '/self/applications/{appId}/branch', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdBranch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .branch.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdBranchesKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/branches', params] as const
}

export function useGetSelfApplicationsAppIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdBranchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdBranchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdBuildflavorKey() {
  return ['self', '/self/applications/{appId}/buildflavor', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdBuildflavor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdBuildflavorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['buildflavor']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .buildflavor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdDependenciesKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/dependencies', params] as const
}

export function useGetSelfApplicationsAppIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['dependencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDependenciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['dependencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDependenciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdDependenciesEnvKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/dependencies/env', params] as const
}

export function useGetSelfApplicationsAppIdDependenciesEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.self.applications>['dependencies']['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDependenciesEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .dependencies.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdDependenciesEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.self.applications>['dependencies']['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDependenciesEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .dependencies.env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdDependenciesDependencyIdKey() {
  return ['self', '/self/applications/{appId}/dependencies/{dependencyId}', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdDependenciesDependencyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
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
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .dependencies(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdDependenciesDependencyIdKey() {
  return ['self', '/self/applications/{appId}/dependencies/{dependencyId}', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdDependenciesDependencyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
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
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .dependencies(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdDependentsKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/dependents', params] as const
}

export function useGetSelfApplicationsAppIdDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['dependents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDependentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).dependents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['dependents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDependentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).dependents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdDeploymentsKey(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/applications/{appId}/deployments', params, keyArgs] as const
}

export function useGetSelfApplicationsAppIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdDeploymentsDeploymentIdKey(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
) {
  return ['self', '/self/applications/{appId}/deployments/{deploymentId}', params, params2] as const
}

export function useGetSelfApplicationsAppIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesKey() {
  return [
    'self',
    '/self/applications/{appId}/deployments/{deploymentId}/instances',
    'DELETE',
  ] as const
}

export function useDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.self.applications>['deployments']
            >['instances']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.self.applications>['deployments']
          >['instances']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.self.applications>['deployments']
          >['instances']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.self.applications>['deployments']
            >['instances']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.self.applications>['deployments']
          >['instances']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.self.applications>['deployments']
          >['instances']['delete']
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
                ReturnType<typeof client.self.applications>['deployments']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.self.applications>['deployments']
              >['instances']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .deployments(params2)
          .instances.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdEnvKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/env', params] as const
}

export function useGetSelfApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdEnvKey() {
  return ['self', '/self/applications/{appId}/env', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdEnvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .env.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdEnvEnvNameKey() {
  return ['self', '/self/applications/{appId}/env/{envName}', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['env']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdEnvEnvNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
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
              ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .env(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdEnvEnvNameKey() {
  return ['self', '/self/applications/{appId}/env/{envName}', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['env']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdEnvEnvNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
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
              ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .env(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdExposedEnvKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/exposed_env', params] as const
}

export function useGetSelfApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdExposedEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .exposed_env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdExposedEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .exposed_env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdExposedEnvKey() {
  return ['self', '/self/applications/{appId}/exposed_env', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdExposedEnvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['exposed_env']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .exposed_env.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdInstancesKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/instances', params] as const
}

export function useGetSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdInstancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfApplicationsAppIdInstancesKey() {
  return ['self', '/self/applications/{appId}/instances', 'POST'] as const
}

export function usePostSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfApplicationsAppIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['instances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .instances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdInstancesKey() {
  return ['self', '/self/applications/{appId}/instances', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['instances']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .instances.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdInstancesInstanceIdKey(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['instances']>[0],
) {
  return ['self', '/self/applications/{appId}/instances/{instanceId}', params, params2] as const
}

export function useGetSelfApplicationsAppIdInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdInstancesInstanceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .instances(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdInstancesInstanceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .instances(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdTagsKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/tags', params] as const
}

export function useGetSelfApplicationsAppIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdTagsTagKey() {
  return ['self', '/self/applications/{appId}/tags/{tag}', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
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
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .tags(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdTagsTagKey() {
  return ['self', '/self/applications/{appId}/tags/{tag}', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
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
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdVhostsKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/vhosts', params] as const
}

export function useGetSelfApplicationsAppIdVhosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['vhosts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdVhostsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).vhosts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdVhosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.applications>['vhosts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdVhostsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.applications(params).vhosts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfApplicationsAppIdVhostsFavouriteKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/vhosts/favourite', params] as const
}

export function useGetSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdVhostsFavouriteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .vhosts.favourite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfApplicationsAppIdVhostsFavouriteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self
          .applications(params)
          .vhosts.favourite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdVhostsFavouriteKey() {
  return ['self', '/self/applications/{appId}/vhosts/favourite', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdVhostsFavouriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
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
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .vhosts.favourite.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdVhostsFavouriteKey() {
  return ['self', '/self/applications/{appId}/vhosts/favourite', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdVhostsFavouriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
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
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .vhosts.favourite.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSelfApplicationsAppIdVhostsDomainKey() {
  return ['self', '/self/applications/{appId}/vhosts/{domain}', 'PUT'] as const
}

export function usePutSelfApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfApplicationsAppIdVhostsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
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
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .vhosts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfApplicationsAppIdVhostsDomainKey() {
  return ['self', '/self/applications/{appId}/vhosts/{domain}', 'DELETE'] as const
}

export function useDeleteSelfApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfApplicationsAppIdVhostsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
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
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .applications(params)
          .vhosts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSelfAvatarKey() {
  return ['self', '/self/avatar', 'PUT'] as const
}

export function usePutSelfAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.self.avatar.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.avatar.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.self.avatar.put>[0]
      options?: Parameters<typeof client.self.avatar.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.avatar.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.self.avatar.put>[0]
        options?: Parameters<typeof client.self.avatar.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.self.avatar.put>[0]
            options?: Parameters<typeof client.self.avatar.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.avatar.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSelfChangePasswordKey() {
  return ['self', '/self/change_password', 'PUT'] as const
}

export function usePutSelfChangePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.self.change_password.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.change_password.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.change_password.put>[0]
      options?: Parameters<typeof client.self.change_password.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.change_password.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.change_password.put>[0]
        options?: Parameters<typeof client.self.change_password.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.change_password.put>[0]
            options?: Parameters<typeof client.self.change_password.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.change_password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfCliTokensKey(options?: Parameters<typeof client.self.cli_tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/cli_tokens', keyArgs] as const
}

export function useGetSelfCliTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.cli_tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.cli_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfCliTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.cli_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfCliTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.cli_tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.cli_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfCliTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.cli_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfConfirmationEmailKey() {
  return ['self', '/self/confirmation_email'] as const
}

export function useGetSelfConfirmationEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.self.confirmation_email.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.confirmation_email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConfirmationEmailKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.confirmation_email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfConfirmationEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.self.confirmation_email.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.confirmation_email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConfirmationEmailKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.confirmation_email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfConsumersKey() {
  return ['self', '/self/consumers'] as const
}

export function useGetSelfConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.consumers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfConsumersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.consumers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfConsumersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfConsumersKey() {
  return ['self', '/self/consumers', 'POST'] as const
}

export function usePostSelfConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.consumers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.self.consumers.post>[0]
      options?: Parameters<typeof client.self.consumers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfConsumersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.consumers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.self.consumers.post>[0]
        options?: Parameters<typeof client.self.consumers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.self.consumers.post>[0]
            options?: Parameters<typeof client.self.consumers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.consumers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfConsumersKeyKey(params: Parameters<typeof client.self.consumers>[0]) {
  return ['self', '/self/consumers/{key}', params] as const
}

export function useGetSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.consumers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConsumersKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.consumers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConsumersKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfConsumersKeyKey() {
  return ['self', '/self/consumers/{key}', 'PUT'] as const
}

export function usePutSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfConsumersKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.consumers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfConsumersKeyKey() {
  return ['self', '/self/consumers/{key}', 'DELETE'] as const
}

export function useDeleteSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfConsumersKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.consumers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfConsumersKeySecretKey(
  params: Parameters<typeof client.self.consumers>[0],
) {
  return ['self', '/self/consumers/{key}/secret', params] as const
}

export function useGetSelfConsumersKeySecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.consumers>['secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConsumersKeySecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumers(params).secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfConsumersKeySecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.consumers>['secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConsumersKeySecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumers(params).secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfConsumptionsKey(
  options?: Parameters<typeof client.self.consumptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/consumptions', keyArgs] as const
}

export function useGetSelfConsumptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.consumptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.consumptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConsumptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.consumptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfConsumptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.consumptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.consumptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfConsumptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.consumptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.consumptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfCreditsKey() {
  return ['self', '/self/credits'] as const
}

export function useGetSelfCredits<
  TError = Exclude<Awaited<ReturnType<typeof client.self.credits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.credits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfCreditsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfCredits<
  TError = Exclude<Awaited<ReturnType<typeof client.self.credits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.credits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfCreditsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfEmailsKey() {
  return ['self', '/self/emails'] as const
}

export function useGetSelfEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.self.emails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfEmailsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.self.emails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfEmailsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfEmailsEmailKey() {
  return ['self', '/self/emails/{email}', 'PUT'] as const
}

export function usePutSelfEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.emails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfEmailsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.emails(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfEmailsEmailKey() {
  return ['self', '/self/emails/{email}', 'DELETE'] as const
}

export function useDeleteSelfEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.emails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfEmailsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.emails(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfIdKey() {
  return ['self', '/self/id'] as const
}

export function useGetSelfId<
  TError = Exclude<Awaited<ReturnType<typeof client.self.id.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.id.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfIdKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfId<
  TError = Exclude<Awaited<ReturnType<typeof client.self.id.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.id.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfIdKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfInstancesKey() {
  return ['self', '/self/instances'] as const
}

export function useGetSelfInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.self.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfInstancesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.self.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfInstancesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfKeysKey() {
  return ['self', '/self/keys'] as const
}

export function useGetSelfKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.self.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.self.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfKeysKeyKey() {
  return ['self', '/self/keys/{key}', 'PUT'] as const
}

export function usePutSelfKeysKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.self.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfKeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.keys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfKeysKeyKey() {
  return ['self', '/self/keys/{key}', 'DELETE'] as const
}

export function useDeleteSelfKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfKeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSelfMfaKindKey() {
  return ['self', '/self/mfa/{kind}', 'PUT'] as const
}

export function usePutSelfMfaKind<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfMfaKindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.mfa(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSelfMfaKindKey() {
  return ['self', '/self/mfa/{kind}', 'POST'] as const
}

export function usePostSelfMfaKind<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfMfaKindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.mfa(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfMfaKindKey() {
  return ['self', '/self/mfa/{kind}', 'DELETE'] as const
}

export function useDeleteSelfMfaKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfMfaKindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.mfa(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfMfaKindBackupcodesKey(params: Parameters<typeof client.self.mfa>[0]) {
  return ['self', '/self/mfa/{kind}/backupcodes', params] as const
}

export function useGetSelfMfaKindBackupcodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.mfa>['backupcodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfMfaKindBackupcodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.mfa(params).backupcodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfMfaKindBackupcodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.mfa>['backupcodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfMfaKindBackupcodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.mfa(params).backupcodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfMfaKindConfirmationKey() {
  return ['self', '/self/mfa/{kind}/confirmation', 'POST'] as const
}

export function usePostSelfMfaKindConfirmation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfMfaKindConfirmationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self
          .mfa(params)
          .confirmation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfPaymentInfoKey() {
  return ['self', '/self/payment-info'] as const
}

export function useGetSelfPaymentInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.self)['payment-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfPaymentInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self['payment-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.self)['payment-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfPaymentInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self['payment-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfPaymentsBillingsKey() {
  return ['self', '/self/payments/billings'] as const
}

export function useGetSelfPaymentsBillings<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.payments.billings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.billings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsBillingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.billings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.billings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsBillings<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.payments.billings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.billings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsBillingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.billings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.billings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfPaymentsBillingsKey() {
  return ['self', '/self/payments/billings', 'POST'] as const
}

export function usePostSelfPaymentsBillings<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.billings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.payments.billings.post>[0]
      options?: Parameters<typeof client.self.payments.billings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfPaymentsBillingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.billings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.payments.billings.post>[0]
        options?: Parameters<typeof client.self.payments.billings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.payments.billings.post>[0]
            options?: Parameters<typeof client.self.payments.billings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments.billings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfPaymentsBillingsBidKey(
  params: Parameters<typeof client.self.payments.billings>[0],
) {
  return ['self', '/self/payments/billings/{bid}', params] as const
}

export function useGetSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.billings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.payments.billings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsBillingsBidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.billings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.billings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.payments.billings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsBillingsBidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.billings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfPaymentsBillingsBidKey() {
  return ['self', '/self/payments/billings/{bid}', 'PUT'] as const
}

export function usePutSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.billings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfPaymentsBillingsBidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments
          .billings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfPaymentsBillingsBidKey() {
  return ['self', '/self/payments/billings/{bid}', 'DELETE'] as const
}

export function useDeleteSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.billings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfPaymentsBillingsBidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments
          .billings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfPaymentsFullpricePriceKey(
  params: Parameters<typeof client.self.payments.fullprice>[0],
) {
  return ['self', '/self/payments/fullprice/{price}', params] as const
}

export function useGetSelfPaymentsFullpricePrice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.fullprice>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.payments.fullprice>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsFullpricePriceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.fullprice(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsFullpricePrice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.fullprice>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.self.payments.fullprice>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsFullpricePriceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.fullprice(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfPaymentsMethodsKey() {
  return ['self', '/self/payments/methods'] as const
}

export function useGetSelfPaymentsMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.payments.methods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.methods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsMethodsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.methods.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.payments.methods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.methods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsMethodsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.methods.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelfPaymentsMethodsKey() {
  return ['self', '/self/payments/methods', 'POST'] as const
}

export function usePostSelfPaymentsMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.payments.methods.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.payments.methods.post>[0]
      options?: Parameters<typeof client.self.payments.methods.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelfPaymentsMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.methods.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.payments.methods.post>[0]
        options?: Parameters<typeof client.self.payments.methods.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.payments.methods.post>[0]
            options?: Parameters<typeof client.self.payments.methods.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments.methods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfPaymentsMethodsDefaultKey() {
  return ['self', '/self/payments/methods/default'] as const
}

export function useGetSelfPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.methods.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsMethodsDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.methods.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.methods.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsMethodsDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.methods.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfPaymentsMethodsDefaultKey() {
  return ['self', '/self/payments/methods/default', 'PUT'] as const
}

export function usePutSelfPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.methods.default.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.payments.methods.default.put>[0]
      options?: Parameters<typeof client.self.payments.methods.default.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfPaymentsMethodsDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.methods.default.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.payments.methods.default.put>[0]
        options?: Parameters<typeof client.self.payments.methods.default.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.payments.methods.default.put>[0]
            options?: Parameters<typeof client.self.payments.methods.default.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments.methods.default.put(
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

export function getDeleteSelfPaymentsMethodsMIdKey() {
  return ['self', '/self/payments/methods/{mId}', 'DELETE'] as const
}

export function useDeleteSelfPaymentsMethodsMId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.methods>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfPaymentsMethodsMIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments
          .methods(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfPaymentsMonthlyinvoiceKey() {
  return ['self', '/self/payments/monthlyinvoice'] as const
}

export function useGetSelfPaymentsMonthlyinvoice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.monthlyinvoice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsMonthlyinvoiceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.monthlyinvoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsMonthlyinvoice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.monthlyinvoice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsMonthlyinvoiceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.monthlyinvoice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSelfPaymentsMonthlyinvoiceMaxcreditKey() {
  return ['self', '/self/payments/monthlyinvoice/maxcredit', 'PUT'] as const
}

export function usePutSelfPaymentsMonthlyinvoiceMaxcredit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
      options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSelfPaymentsMonthlyinvoiceMaxcreditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
        options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
            options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments.monthlyinvoice.maxcredit.put(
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

export function getGetSelfPaymentsRecurringKey() {
  return ['self', '/self/payments/recurring'] as const
}

export function useGetSelfPaymentsRecurring<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.recurring.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.recurring.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsRecurringKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.recurring.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsRecurring<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.recurring.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.recurring.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsRecurringKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.recurring.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSelfPaymentsRecurringKey() {
  return ['self', '/self/payments/recurring', 'DELETE'] as const
}

export function useDeleteSelfPaymentsRecurring<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.recurring.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.recurring.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.payments.recurring.delete>[0]
      options?: Parameters<typeof client.self.payments.recurring.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfPaymentsRecurringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.recurring.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.payments.recurring.delete>[0]
        options?: Parameters<typeof client.self.payments.recurring.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.payments.recurring.delete>[0]
            options?: Parameters<typeof client.self.payments.recurring.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.payments.recurring.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfPaymentsTokensStripeKey() {
  return ['self', '/self/payments/tokens/stripe'] as const
}

export function useGetSelfPaymentsTokensStripe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.tokens.stripe.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsTokensStripeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.tokens.stripe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfPaymentsTokensStripe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.payments.tokens.stripe.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfPaymentsTokensStripeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.payments.tokens.stripe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelfTokensKey() {
  return ['self', '/self/tokens'] as const
}

export function useGetSelfTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSelfTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSelfTokensKey() {
  return ['self', '/self/tokens', 'DELETE'] as const
}

export function useDeleteSelfTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.tokens.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.self.tokens.delete>[0]
      options?: Parameters<typeof client.self.tokens.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.self.tokens.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.self.tokens.delete>[0]
        options?: Parameters<typeof client.self.tokens.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.self.tokens.delete>[0]
            options?: Parameters<typeof client.self.tokens.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.tokens.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSelfTokensTokenKey() {
  return ['self', '/self/tokens/{token}', 'DELETE'] as const
}

export function useDeleteSelfTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSelfTokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.self.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSelfValidateEmailKey(
  options?: Parameters<typeof client.self.validate_email.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/validate_email', keyArgs] as const
}

export function useGetSelfValidateEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.self.validate_email.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.validate_email.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.validate_email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfValidateEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.self.validate_email.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.validate_email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelfValidateEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.self.validate_email.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.self.validate_email.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.self.validate_email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelfValidateEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.self.validate_email.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.self.validate_email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSummaryKey() {
  return ['summary', '/summary'] as const
}

export function useGetSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.summary.get(clientOptions)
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
      options?: Parameters<typeof client.users.post>[1]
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
        options?: Parameters<typeof client.users.post>[1]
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
            options?: Parameters<typeof client.users.post>[1]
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

export function getGetUsersIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function useGetUsersId<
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
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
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

export function useImmutableGetUsersId<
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
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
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

export function getGetUsersIdApplicationsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/applications', params] as const
}

export function useGetUsersIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdApplicationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdApplicationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdGitInfoKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/git-info', params] as const
}

export function useGetUsersUserIdGitInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['git-info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdGitInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params)['git-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdGitInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['git-info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdGitInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params)['git-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ProvidersAddonMatomoResourcesKey() {
  return ['v2', '/v2/providers/addon-matomo/resources', 'POST'] as const
}

export function usePostV2ProvidersAddonMatomoResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
      options?: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ProvidersAddonMatomoResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
        options?: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
            options?: Parameters<
              (typeof client.v2.providers)['addon-matomo']['resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.providers['addon-matomo'].resources.post(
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

export function getDeleteV2ProvidersAddonMatomoResourcesMatomoIdKey() {
  return ['v2', '/v2/providers/addon-matomo/resources/{matomoId}', 'DELETE'] as const
}

export function useDeleteV2ProvidersAddonMatomoResourcesMatomoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ProvidersAddonMatomoResourcesMatomoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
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
              ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.providers['addon-matomo']
          .resources(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3LogsAppIdKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}', params] as const
}

export function useGetV3LogsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3LogsAppIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LogsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3LogsAppIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3LogsAppIdDrainsKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}/drains', params] as const
}

export function useGetV3LogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdDrainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params).drains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdDrainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params).drains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3LogsAppIdDrainsKey() {
  return ['v3', '/v3/logs/{appId}/drains', 'POST'] as const
}

export function usePostV3LogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3LogsAppIdDrainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.logs(params).drains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3LogsAppIdDrainsIdOrUrlKey(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
) {
  return ['v3', '/v3/logs/{appId}/drains/:idOrUrl', params, params2] as const
}

export function useGetV3LogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdDrainsIdOrUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params).drains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdDrainsIdOrUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params).drains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3LogsAppIdDrainsIdOrUrlKey() {
  return ['v3', '/v3/logs/{appId}/drains/:idOrUrl', 'DELETE'] as const
}

export function useDeleteV3LogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3LogsAppIdDrainsIdOrUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .logs(params)
          .drains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3LogsAppIdLogsChunkedKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}/logs-chunked', params] as const
}

export function useGetV3LogsAppIdLogsChunked<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdLogsChunkedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params)['logs-chunked'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LogsAppIdLogsChunked<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdLogsChunkedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params)['logs-chunked'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3LogsAppIdLogsSocketKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}/logs-socket', params] as const
}

export function useGetV3LogsAppIdLogsSocket<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-socket']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdLogsSocketKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params)['logs-socket'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LogsAppIdLogsSocket<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-socket']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsAppIdLogsSocketKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params)['logs-socket'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4AddonProvidersAddonMatomoAddonsMatomoIdKey(
  params: Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0],
) {
  return ['v4', '/v4/addon-providers/addon-matomo/addons/{matomoId}', params] as const
}

export function useGetV4AddonProvidersAddonMatomoAddonsMatomoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersAddonMatomoAddonsMatomoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4['addon-providers']['addon-matomo']
          .addons(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AddonProvidersAddonMatomoAddonsMatomoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersAddonMatomoAddonsMatomoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4['addon-providers']['addon-matomo']
          .addons(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4AddonProvidersAddonMatomoTokenValidateKey(
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/addon-providers/addon-matomo/token/validate', keyArgs] as const
}

export function useGetV4AddonProvidersAddonMatomoTokenValidate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersAddonMatomoTokenValidateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4['addon-providers']['addon-matomo'].token.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AddonProvidersAddonMatomoTokenValidate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersAddonMatomoTokenValidateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v4['addon-providers']['addon-matomo'].token.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdKey(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
) {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
    params,
  ] as const
}

export function useGetV4AddonProvidersConfigProviderAddonsConfigurationProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AddonProvidersConfigProviderAddonsConfigurationProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvKey(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
) {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    params,
  ] as const
}

export function useGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v4)['addon-providers']['config-provider']['addons']
            >['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v4)['addon-providers']['config-provider']['addons']
            >['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(params)
          .env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v4)['addon-providers']['config-provider']['addons']
            >['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v4)['addon-providers']['config-provider']['addons']
            >['env']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(params)
          .env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvKey() {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    'PUT',
  ] as const
}

export function usePutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v4)['addon-providers']['config-provider']['addons']
            >['env']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v4)['addon-providers']['config-provider']['addons']
            >['env']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['put']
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
                (typeof client.v4)['addon-providers']['config-provider']['addons']
              >['env']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v4)['addon-providers']['config-provider']['addons']
              >['env']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(params)
          .env.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
) {
  return ['v4', '/v4/networkgroups/organisations/{ownerId}/networkgroups', params] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsKey() {
  return ['v4', '/v4/networkgroups/organisations/{ownerId}/networkgroups', 'POST'] as const
}

export function usePostV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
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
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    params,
    params2,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    'DELETE',
  ] as const
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['delete']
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
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
    'POST',
  ] as const
}

export function usePostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']['post']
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
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          ['external-peers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers/{peerId}',
    'DELETE',
  ] as const
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['external-peers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']
          >['delete']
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
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          ['external-peers'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    params,
    params2,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    'POST',
  ] as const
}

export function usePostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['post']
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
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .members(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .members(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    'DELETE',
  ] as const
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['delete']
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
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .members(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
    params,
    params2,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['peers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['peers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    'DELETE',
  ] as const
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['delete']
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
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .wireguard.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .wireguard.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration/stream',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .wireguard.configuration.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['peers']
            >['wireguard']['configuration']['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .peers(params3)
          .wireguard.configuration.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
    params,
    params2,
  ] as const
}

export function useGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['stream']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.networkgroups
          .organisations(params)
          .networkgroups(params2)
          .stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVendorAddonsKey() {
  return ['vendor', '/vendor//addons', 'POST'] as const
}

export function usePostVendorAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.addons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vendor.addons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.vendor.addons.post>[0]
      options?: Parameters<typeof client.vendor.addons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVendorAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vendor.addons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.vendor.addons.post>[0]
        options?: Parameters<typeof client.vendor.addons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.vendor.addons.post>[0]
            options?: Parameters<typeof client.vendor.addons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vendor.addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVendorAppsAddonIdLogscollectorKey(
  params: Parameters<typeof client.vendor.apps>[0],
) {
  return ['vendor', '/vendor//apps/{addonId}/logscollector', params] as const
}

export function useGetVendorAppsAddonIdLogscollector<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vendor.apps>['logscollector']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVendorAppsAddonIdLogscollectorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vendor.apps(params).logscollector.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVendorAppsAddonIdLogscollector<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vendor.apps>['logscollector']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVendorAppsAddonIdLogscollectorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vendor.apps(params).logscollector.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVendorAppsKey(options?: Parameters<typeof client.vendor.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vendor', '/vendor/apps', keyArgs] as const
}

export function useGetVendorApps<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vendor.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVendorAppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vendor.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVendorApps<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vendor.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVendorAppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vendor.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVendorAppsAddonIdKey(params: Parameters<typeof client.vendor.apps>[0]) {
  return ['vendor', '/vendor/apps/{addonId}', params] as const
}

export function useGetVendorAppsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vendor.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVendorAppsAddonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vendor.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVendorAppsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vendor.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVendorAppsAddonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vendor.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVendorAppsAddonIdKey() {
  return ['vendor', '/vendor/apps/{addonId}', 'PUT'] as const
}

export function usePutVendorAppsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVendorAppsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vendor.apps(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVendorAppsAddonIdConsumptionsKey() {
  return ['vendor', '/vendor/apps/{addonId}/consumptions', 'POST'] as const
}

export function usePostVendorAppsAddonIdConsumptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVendorAppsAddonIdConsumptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vendor
          .apps(params)
          .consumptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVendorAppsAddonIdMigrationCallbackKey() {
  return ['vendor', '/vendor/apps/{addonId}/migration_callback', 'PUT'] as const
}

export function usePutVendorAppsAddonIdMigrationCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
        options?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVendorAppsAddonIdMigrationCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
        options?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.vendor.apps>['migration_callback']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.vendor
          .apps(params)
          .migration_callback.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
