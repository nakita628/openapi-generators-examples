import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getGetV3DeploymentsKey() {
  return ['v3', '/v3/deployments'] as const
}

export function useGetV3Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3DeploymentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3DeploymentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3DeploymentsKey() {
  return ['v3', '/v3/deployments', 'POST'] as const
}

export function usePostV3Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.deployments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.deployments.post>[0]
      options?: Parameters<typeof client.v3.deployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3DeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.deployments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.deployments.post>[0]
        options?: Parameters<typeof client.v3.deployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.deployments.post>[0]
            options?: Parameters<typeof client.v3.deployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3DeploymentsIdKey(params: Parameters<typeof client.v3.deployments>[0]) {
  return ['v3', '/v3/deployments/{id}', params] as const
}

export function useGetV3DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3DeploymentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3DeploymentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3DeploymentsIdKey() {
  return ['v3', '/v3/deployments/{id}', 'DELETE'] as const
}

export function useDeleteV3DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3DeploymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.deployments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3HeartbeatsLogIdIdKey() {
  return ['v3', '/v3/heartbeats/{logId}/{id}', 'POST'] as const
}

export function usePostV3HeartbeatsLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.heartbeats>[0],
  params2: Parameters<ReturnType<typeof client.v3.heartbeats>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3HeartbeatsLogIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .heartbeats(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3LogsKey() {
  return ['v3', '/v3/logs'] as const
}

export function useGetV3Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3LogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3LogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3LogsKey() {
  return ['v3', '/v3/logs', 'POST'] as const
}

export function usePostV3Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.logs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.logs.post>[0]
      options?: Parameters<typeof client.v3.logs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3LogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.logs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.logs.post>[0]
        options?: Parameters<typeof client.v3.logs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.logs.post>[0]
            options?: Parameters<typeof client.v3.logs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3LogsIdKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{id}', params] as const
}

export function useGetV3LogsId<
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
    enabled !== false ? (customKey === undefined ? getGetV3LogsIdKey(params) : customKey) : null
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

export function useImmutableGetV3LogsId<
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
    enabled !== false ? (customKey === undefined ? getGetV3LogsIdKey(params) : customKey) : null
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

export function getGetV3LogsIdDiagnoseKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{id}/_diagnose', params] as const
}

export function useGetV3LogsIdDiagnose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsIdDiagnoseKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params)._diagnose.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3LogsIdDiagnose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3LogsIdDiagnoseKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.logs(params)._diagnose.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3LogsIdDisableKey() {
  return ['v3', '/v3/logs/{id}/_disable', 'POST'] as const
}

export function usePostV3LogsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3LogsIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.logs(params)._disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3LogsIdEnableKey() {
  return ['v3', '/v3/logs/{id}/_enable', 'POST'] as const
}

export function usePostV3LogsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3LogsIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.logs(params)._enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3MessagesLogIdKey(
  params: Parameters<typeof client.v3.messages>[0],
  options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/messages/{logId}', params, keyArgs] as const
}

export function useGetV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3MessagesLogIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3MessagesLogIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3MessagesLogIdKey() {
  return ['v3', '/v3/messages/{logId}', 'POST'] as const
}

export function usePostV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MessagesLogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.messages(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV3MessagesLogIdKey() {
  return ['v3', '/v3/messages/{logId}', 'DELETE'] as const
}

export function useDeleteV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3MessagesLogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.messages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3MessagesLogIdBulkKey() {
  return ['v3', '/v3/messages/{logId}/_bulk', 'POST'] as const
}

export function usePostV3MessagesLogIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MessagesLogIdBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.messages(params)._bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3MessagesLogIdFixKey() {
  return ['v3', '/v3/messages/{logId}/_fix', 'POST'] as const
}

export function usePostV3MessagesLogIdFix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MessagesLogIdFixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.messages(params)._fix.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3MessagesLogIdIdKey(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
) {
  return ['v3', '/v3/messages/{logId}/{id}', params, params2] as const
}

export function useGetV3MessagesLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3MessagesLogIdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.messages(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3MessagesLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3MessagesLogIdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.messages(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3MessagesLogIdIdKey() {
  return ['v3', '/v3/messages/{logId}/{id}', 'DELETE'] as const
}

export function useDeleteV3MessagesLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3MessagesLogIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .messages(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3MessagesLogIdIdFixKey() {
  return ['v3', '/v3/messages/{logId}/{id}/_fix', 'POST'] as const
}

export function usePostV3MessagesLogIdIdFix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MessagesLogIdIdFixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .messages(params)(params2)
          ._fix.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3MessagesLogIdIdHideKey() {
  return ['v3', '/v3/messages/{logId}/{id}/_hide', 'POST'] as const
}

export function usePostV3MessagesLogIdIdHide<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MessagesLogIdIdHideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .messages(params)(params2)
          ._hide.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3SourcemapsLogIdKey() {
  return ['v3', '/v3/sourcemaps/{logId}', 'POST'] as const
}

export function usePostV3SourcemapsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.sourcemaps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3SourcemapsLogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.sourcemaps(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3UptimechecksKey() {
  return ['v3', '/v3/uptimechecks'] as const
}

export function useGetV3Uptimechecks<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.uptimechecks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3UptimechecksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.uptimechecks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Uptimechecks<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.uptimechecks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3UptimechecksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.uptimechecks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
