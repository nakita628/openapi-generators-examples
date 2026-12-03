import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getGetV1beta1AlertsKey(options?: Parameters<typeof client.v1beta1.alerts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts', keyArgs] as const
}

export function useGetV1beta1Alerts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1beta1.alerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1Alerts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1beta1.alerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1AlertsAlertIdKey(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}', params, keyArgs] as const
}

export function useGetV1beta1AlertsAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsAlertIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1AlertsAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsAlertIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1beta1AlertsAlertIdKey() {
  return ['v1beta1', '/v1beta1/alerts/{alertId}', 'DELETE'] as const
}

export function useDeleteV1beta1AlertsAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1beta1AlertsAlertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1.alerts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1AlertsAlertIdFeedbackKey(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}/feedback', params, keyArgs] as const
}

export function useGetV1beta1AlertsAlertIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsAlertIdFeedbackKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts(params).feedback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1AlertsAlertIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsAlertIdFeedbackKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts(params).feedback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta1AlertsAlertIdFeedbackKey() {
  return ['v1beta1', '/v1beta1/alerts/{alertId}/feedback', 'POST'] as const
}

export function usePostV1beta1AlertsAlertIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1AlertsAlertIdFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .alerts(params)
          .feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1AlertsAlertIdMetadataKey(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}/metadata', params, keyArgs] as const
}

export function useGetV1beta1AlertsAlertIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsAlertIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1AlertsAlertIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1AlertsAlertIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.alerts(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta1AlertsBatchDeleteKey() {
  return ['v1beta1', '/v1beta1/alerts:batchDelete', 'POST'] as const
}

export function usePostV1beta1AlertsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1AlertsBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
        options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1['alerts:batchDelete'].post(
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

export function getPostV1beta1AlertsBatchUndeleteKey() {
  return ['v1beta1', '/v1beta1/alerts:batchUndelete', 'POST'] as const
}

export function usePostV1beta1AlertsBatchUndelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1AlertsBatchUndeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
        options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1['alerts:batchUndelete'].post(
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

export function getGetV1beta1SettingsKey(
  options?: Parameters<typeof client.v1beta1.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/settings', keyArgs] as const
}

export function useGetV1beta1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1beta1.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1SettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1beta1.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1SettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1beta1SettingsKey() {
  return ['v1beta1', '/v1beta1/settings', 'PATCH'] as const
}

export function usePatchV1beta1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1beta1.settings.patch>[0]
      options?: Parameters<typeof client.v1beta1.settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1beta1SettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1beta1.settings.patch>[0]
        options?: Parameters<typeof client.v1beta1.settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1beta1.settings.patch>[0]
            options?: Parameters<typeof client.v1beta1.settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
