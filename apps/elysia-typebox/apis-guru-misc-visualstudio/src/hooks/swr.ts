import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInternalKey() {
  return ['internal'] as const
}

export function getTunnelauthKey() {
  return ['tunnelauth'] as const
}

export function getWarmupKey() {
  return ['warmup'] as const
}

export function getPostApiV1AgentTelemetryKey() {
  return ['api', '/api/v1/AgentTelemetry', 'POST'] as const
}

export function usePostApiV1AgentTelemetry<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.AgentTelemetry.post>[0]
      options?: Parameters<typeof client.api.v1.AgentTelemetry.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AgentTelemetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.AgentTelemetry.post>[0]
        options?: Parameters<typeof client.api.v1.AgentTelemetry.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.AgentTelemetry.post>[0]
            options?: Parameters<typeof client.api.v1.AgentTelemetry.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.AgentTelemetry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AgentTelemetryStandaloneKey() {
  return ['api', '/api/v1/AgentTelemetry/standalone', 'POST'] as const
}

export function usePostApiV1AgentTelemetryStandalone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[0]
      options?: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AgentTelemetryStandaloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[0]
        options?: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[0]
            options?: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.AgentTelemetry.standalone.post(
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

export function getGetApiV1AgentsFamilyKey(params: Parameters<typeof client.api.v1.Agents>[0]) {
  return ['api', '/api/v1/Agents/{family}', params] as const
}

export function useGetApiV1AgentsFamily<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AgentsFamilyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AgentsFamily<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AgentsFamilyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EnvironmentsKey(
  options?: Parameters<typeof client.api.v1.Environments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Environments', keyArgs] as const
}

export function useGetApiV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.Environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.Environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsKey() {
  return ['api', '/api/v1/Environments', 'POST'] as const
}

export function usePostApiV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Environments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Environments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.Environments.post>[0]
      options?: Parameters<typeof client.api.v1.Environments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.Environments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.Environments.post>[0]
        options?: Parameters<typeof client.api.v1.Environments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.Environments.post>[0]
            options?: Parameters<typeof client.api.v1.Environments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EnvironmentsEnvironmentIdKey(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Environments/{environmentId}', params, keyArgs] as const
}

export function useGetApiV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1EnvironmentsEnvironmentIdKey() {
  return ['api', '/api/v1/Environments/{environmentId}', 'DELETE'] as const
}

export function useDeleteApiV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EnvironmentsEnvironmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1EnvironmentsEnvironmentIdKey() {
  return ['api', '/api/v1/Environments/{environmentId}', 'PATCH'] as const
}

export function usePatchApiV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1EnvironmentsEnvironmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsEnvironmentIdCallbackKey() {
  return ['api', '/api/v1/Environments/{environmentId}/_callback', 'POST'] as const
}

export function usePostApiV1EnvironmentsEnvironmentIdCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsEnvironmentIdCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['_callback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          ._callback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EnvironmentsEnvironmentIdArchiveKey(
  params: Parameters<typeof client.api.v1.Environments>[0],
) {
  return ['api', '/api/v1/Environments/{environmentId}/archive', params] as const
}

export function useGetApiV1EnvironmentsEnvironmentIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdArchiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).archive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EnvironmentsEnvironmentIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdArchiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).archive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsEnvironmentIdArchiveKey() {
  return ['api', '/api/v1/Environments/{environmentId}/archive', 'POST'] as const
}

export function usePostApiV1EnvironmentsEnvironmentIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsEnvironmentIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsEnvironmentIdExportKey() {
  return ['api', '/api/v1/Environments/{environmentId}/export', 'POST'] as const
}

export function usePostApiV1EnvironmentsEnvironmentIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsEnvironmentIdExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1EnvironmentsEnvironmentIdFolderKey() {
  return ['api', '/api/v1/Environments/{environmentId}/folder', 'PATCH'] as const
}

export function usePatchApiV1EnvironmentsEnvironmentIdFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1EnvironmentsEnvironmentIdFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['folder']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .folder.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EnvironmentsEnvironmentIdHeartbeattokenKey(
  params: Parameters<typeof client.api.v1.Environments>[0],
) {
  return ['api', '/api/v1/Environments/{environmentId}/heartbeattoken', params] as const
}

export function useGetApiV1EnvironmentsEnvironmentIdHeartbeattoken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdHeartbeattokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .heartbeattoken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EnvironmentsEnvironmentIdHeartbeattoken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdHeartbeattokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .heartbeattoken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsEnvironmentIdNotifyKey() {
  return ['api', '/api/v1/Environments/{environmentId}/notify', 'POST'] as const
}

export function usePostApiV1EnvironmentsEnvironmentIdNotify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsEnvironmentIdNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1EnvironmentsEnvironmentIdPortsPortKey() {
  return ['api', '/api/v1/Environments/{environmentId}/ports/{port}', 'PUT'] as const
}

export function usePutApiV1EnvironmentsEnvironmentIdPortsPort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Environments>['ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EnvironmentsEnvironmentIdPortsPortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .ports(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EnvironmentsEnvironmentIdPortsPortKey() {
  return ['api', '/api/v1/Environments/{environmentId}/ports/{port}', 'DELETE'] as const
}

export function useDeleteApiV1EnvironmentsEnvironmentIdPortsPort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Environments>['ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EnvironmentsEnvironmentIdPortsPortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .ports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1EnvironmentsEnvironmentIdRestoreKey() {
  return ['api', '/api/v1/Environments/{environmentId}/restore', 'PATCH'] as const
}

export function usePatchApiV1EnvironmentsEnvironmentIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1EnvironmentsEnvironmentIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['restore']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .restore.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1EnvironmentsEnvironmentIdSecretsKey() {
  return ['api', '/api/v1/Environments/{environmentId}/secrets', 'PUT'] as const
}

export function usePutApiV1EnvironmentsEnvironmentIdSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EnvironmentsEnvironmentIdSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .secrets.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsEnvironmentIdShutdownKey() {
  return ['api', '/api/v1/Environments/{environmentId}/shutdown', 'POST'] as const
}

export function usePostApiV1EnvironmentsEnvironmentIdShutdown<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsEnvironmentIdShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['shutdown']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .shutdown.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1EnvironmentsEnvironmentIdStartKey() {
  return ['api', '/api/v1/Environments/{environmentId}/start', 'POST'] as const
}

export function usePostApiV1EnvironmentsEnvironmentIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EnvironmentsEnvironmentIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .Environments(params)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EnvironmentsEnvironmentIdStateKey(
  params: Parameters<typeof client.api.v1.Environments>[0],
) {
  return ['api', '/api/v1/Environments/{environmentId}/state', params] as const
}

export function useGetApiV1EnvironmentsEnvironmentIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EnvironmentsEnvironmentIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EnvironmentsEnvironmentIdUpdatesKey(
  params: Parameters<typeof client.api.v1.Environments>[0],
) {
  return ['api', '/api/v1/Environments/{environmentId}/updates', params] as const
}

export function useGetApiV1EnvironmentsEnvironmentIdUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['updates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdUpdatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EnvironmentsEnvironmentIdUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['updates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EnvironmentsEnvironmentIdUpdatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Environments(params).updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsBillingResendKey() {
  return ['api', '/api/v1/GenevaActions/Billing/resend', 'POST'] as const
}

export function usePostApiV1GenevaActionsBillingResend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsBillingResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[0]
        options?: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Billing.resend.post(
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

export function getGetApiV1GenevaActionsBillingEnvironmentIdKey(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/GenevaActions/Billing/{environmentId}', params, keyArgs] as const
}

export function useGetApiV1GenevaActionsBillingEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsBillingEnvironmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.GenevaActions.Billing(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenevaActionsBillingEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsBillingEnvironmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.GenevaActions.Billing(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GenevaActionsBillingEnvironmentIdStateChangesKey(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
) {
  return ['api', '/api/v1/GenevaActions/Billing/{environmentId}/state-changes', params] as const
}

export function useGetApiV1GenevaActionsBillingEnvironmentIdStateChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsBillingEnvironmentIdStateChangesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.GenevaActions.Billing(params)['state-changes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenevaActionsBillingEnvironmentIdStateChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsBillingEnvironmentIdStateChangesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.GenevaActions.Billing(params)['state-changes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsBillingEnvironmentIdStateChangesKey() {
  return ['api', '/api/v1/GenevaActions/Billing/{environmentId}/state-changes', 'POST'] as const
}

export function usePostApiV1GenevaActionsBillingEnvironmentIdStateChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Billing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsBillingEnvironmentIdStateChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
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
              ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Billing(params)[
          'state-changes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsConfigurationTargetKey() {
  return ['api', '/api/v1/GenevaActions/Configuration/{target}', 'POST'] as const
}

export function usePostApiV1GenevaActionsConfigurationTarget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Configuration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsConfigurationTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']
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
              ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Configuration(params).post(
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

export function getGetApiV1GenevaActionsConfigurationTargetKeyKey(
  params: Parameters<typeof client.api.v1.GenevaActions.Configuration>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0],
) {
  return ['api', '/api/v1/GenevaActions/Configuration/{target}/{key}', params, params2] as const
}

export function useGetApiV1GenevaActionsConfigurationTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Configuration>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsConfigurationTargetKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.GenevaActions.Configuration(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenevaActionsConfigurationTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Configuration>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsConfigurationTargetKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.GenevaActions.Configuration(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1GenevaActionsConfigurationTargetKeyKey() {
  return ['api', '/api/v1/GenevaActions/Configuration/{target}/{key}', 'DELETE'] as const
}

export function useDeleteApiV1GenevaActionsConfigurationTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Configuration>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1GenevaActionsConfigurationTargetKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Configuration(params)(
          params2,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1GenevaActionsEnvironmentsEnvironmentIdKey(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
) {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}', params] as const
}

export function useGetApiV1GenevaActionsEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsEnvironmentsEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.GenevaActions.Environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenevaActionsEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsEnvironmentsEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.GenevaActions.Environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1GenevaActionsEnvironmentsEnvironmentIdKey() {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}', 'DELETE'] as const
}

export function useDeleteApiV1GenevaActionsEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1GenevaActionsEnvironmentsEnvironmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']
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
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(params).delete(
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

export function getPutApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveKey() {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}/archive', 'PUT'] as const
}

export function usePutApiV1GenevaActionsEnvironmentsEnvironmentIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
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
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(params).archive.put(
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

export function getGetApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobKey(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
  >[0],
) {
  return [
    'api',
    '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
    params,
    params2,
  ] as const
}

export function useGetApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobKey(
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
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(params)
          .archived_storage_sas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobKey(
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
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(params)
          .archived_storage_sas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownKey() {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}/shutdown', 'PUT'] as const
}

export function usePutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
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
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(params).shutdown.put(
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

export function getPostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsKey() {
  return [
    'api',
    '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
    'POST',
  ] as const
}

export function usePostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.GenevaActions.Environments
        >['upload']['running']['vm']['logs']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.GenevaActions.Environments
            >['upload']['running']['vm']['logs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.api.v1.GenevaActions.Environments
          >['upload']['running']['vm']['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.GenevaActions.Environments
          >['upload']['running']['vm']['logs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.GenevaActions.Environments
            >['upload']['running']['vm']['logs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.api.v1.GenevaActions.Environments
          >['upload']['running']['vm']['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.GenevaActions.Environments
          >['upload']['running']['vm']['logs']['post']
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
                typeof client.api.v1.GenevaActions.Environments
              >['upload']['running']['vm']['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.GenevaActions.Environments
              >['upload']['running']['vm']['logs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(
          params,
        ).upload.running.vm.logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsPoolsChangeResourceDeletionSettingKey() {
  return ['api', '/api/v1/GenevaActions/Pools/change-resource-deletion-setting', 'POST'] as const
}

export function usePostApiV1GenevaActionsPoolsChangeResourceDeletionSetting<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsPoolsChangeResourceDeletionSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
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
              (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Pools[
          'change-resource-deletion-setting'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsPoolsPoolCodeRotatePoolKey() {
  return ['api', '/api/v1/GenevaActions/Pools/{poolCode}/rotate-pool', 'POST'] as const
}

export function usePostApiV1GenevaActionsPoolsPoolCodeRotatePool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsPoolsPoolCodeRotatePoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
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
              ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Pools(params)['rotate-pool'].post(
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

export function getPostApiV1GenevaActionsPoolsTargetKey() {
  return ['api', '/api/v1/GenevaActions/Pools/{target}', 'POST'] as const
}

export function usePostApiV1GenevaActionsPoolsTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsPoolsTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Pools(params).post(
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

export function getPostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsKey() {
  return ['api', '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings', 'POST'] as const
}

export function usePostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
      >[0]
      options?: Parameters<
        typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
        >[0]
        options?: Parameters<
          typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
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
              typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
            >[0]
            options?: Parameters<
              typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post(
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

export function getPostApiV1GenevaActionsPrebuildsPoolsDeleteKey() {
  return ['api', '/api/v1/GenevaActions/Prebuilds/pools/delete', 'POST'] as const
}

export function usePostApiV1GenevaActionsPrebuildsPoolsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsPrebuildsPoolsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[0]
        options?: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Prebuilds.pools.delete.post(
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

export function getPostApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesKey() {
  return [
    'api',
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    'POST',
  ] as const
}

export function usePostApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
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
              (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Privacy[
          'refresh-profile-telemetry-properties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsResourcesResourceIdUnderInvestigationKey() {
  return [
    'api',
    '/api/v1/GenevaActions/Resources/{resourceId}/under-investigation',
    'POST',
  ] as const
}

export function usePostApiV1GenevaActionsResourcesResourceIdUnderInvestigation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.GenevaActions.Resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsResourcesResourceIdUnderInvestigationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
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
                typeof client.api.v1.GenevaActions.Resources
              >['under-investigation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.GenevaActions.Resources
              >['under-investigation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.Resources(params)[
          'under-investigation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GenevaActionsVnetPoolDefinitionsKey() {
  return ['api', '/api/v1/GenevaActions/VnetPoolDefinitions', 'POST'] as const
}

export function usePostApiV1GenevaActionsVnetPoolDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GenevaActionsVnetPoolDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[0]
        options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.VnetPoolDefinitions.post(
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

export function getDeleteApiV1GenevaActionsVnetPoolDefinitionsKey() {
  return ['api', '/api/v1/GenevaActions/VnetPoolDefinitions', 'DELETE'] as const
}

export function useDeleteApiV1GenevaActionsVnetPoolDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1GenevaActionsVnetPoolDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[0]
        options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.GenevaActions.VnetPoolDefinitions.delete(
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

export function getPostApiV1HeartBeatKey() {
  return ['api', '/api/v1/HeartBeat', 'POST'] as const
}

export function usePostApiV1HeartBeat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.HeartBeat.post>[0]
      options?: Parameters<typeof client.api.v1.HeartBeat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1HeartBeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.HeartBeat.post>[0]
        options?: Parameters<typeof client.api.v1.HeartBeat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.HeartBeat.post>[0]
            options?: Parameters<typeof client.api.v1.HeartBeat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.HeartBeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LocationsKey() {
  return ['api', '/api/v1/Locations'] as const
}

export function useGetApiV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LocationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LocationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LocationsLocationKey(
  params: Parameters<typeof client.api.v1.Locations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Locations/{location}', params, keyArgs] as const
}

export function useGetApiV1LocationsLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsLocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LocationsLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsLocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PrebuildsPoolsPoolIdInstancesKey() {
  return ['api', '/api/v1/Prebuilds/pools/{poolId}/instances', 'PUT'] as const
}

export function usePutApiV1PrebuildsPoolsPoolIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Prebuilds.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PrebuildsPoolsPoolIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']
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
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Prebuilds.pools(params).instances.put(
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

export function getPostApiV1PrebuildsPoolsPoolIdInstancesKey() {
  return ['api', '/api/v1/Prebuilds/pools/{poolId}/instances', 'POST'] as const
}

export function usePostApiV1PrebuildsPoolsPoolIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Prebuilds.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PrebuildsPoolsPoolIdInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']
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
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Prebuilds.pools(params).instances.post(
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

export function getGetApiV1PrebuildsTemplateEnvironmentIdKey(
  params: Parameters<typeof client.api.v1.Prebuilds.template>[0],
) {
  return ['api', '/api/v1/Prebuilds/template/{environmentId}', params] as const
}

export function useGetApiV1PrebuildsTemplateEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Prebuilds.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PrebuildsTemplateEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Prebuilds.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PrebuildsTemplateEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Prebuilds.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PrebuildsTemplateEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Prebuilds.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusKey(
  params: Parameters<typeof client.api.v1.Prebuilds.templates.repo>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
    >['location']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
      >['location']
    >['skus']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/Prebuilds/templates/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/skus',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
          >['location']
        >['skus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Prebuilds.templates.repo>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
    >['location']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']
                >['hash']
              >['location']
            >['skus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
        >['location']
      >['skus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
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
                ReturnType<
                  ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']
                >['hash']
              >['location']
            >['skus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Prebuilds.templates
          .repo(params)
          .branch(params2)
          .hash(params3)
          .location(params4)
          .skus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
          >['location']
        >['skus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Prebuilds.templates.repo>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
    >['location']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']
                >['hash']
              >['location']
            >['skus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
        >['location']
      >['skus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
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
                ReturnType<
                  ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']
                >['hash']
              >['location']
            >['skus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Prebuilds.templates
          .repo(params)
          .branch(params2)
          .hash(params3)
          .location(params4)
          .skus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SasKey() {
  return ['api', '/api/v1/Sas'] as const
}

export function useGetApiV1Sas<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Sas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SasKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Sas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Sas<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Sas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SasKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Sas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecretsKey(options?: Parameters<typeof client.api.v1.Secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Secrets', keyArgs] as const
}

export function useGetApiV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.Secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecretsKey() {
  return ['api', '/api/v1/Secrets', 'POST'] as const
}

export function usePostApiV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.Secrets.post>[0]
      options?: Parameters<typeof client.api.v1.Secrets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.Secrets.post>[0]
        options?: Parameters<typeof client.api.v1.Secrets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.Secrets.post>[0]
            options?: Parameters<typeof client.api.v1.Secrets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Secrets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SecretsSecretIdKey() {
  return ['api', '/api/v1/Secrets/{secretId}', 'PUT'] as const
}

export function usePutApiV1SecretsSecretId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecretsSecretIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Secrets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecretsSecretIdKey() {
  return ['api', '/api/v1/Secrets/{secretId}', 'DELETE'] as const
}

export function useDeleteApiV1SecretsSecretId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecretsSecretIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Secrets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TenantTenantIdKey(params: Parameters<typeof client.api.v1.Tenant>[0]) {
  return ['api', '/api/v1/Tenant/{tenantId}', params] as const
}

export function useGetApiV1TenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tenant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Tenant(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tenant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Tenant(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TenantTenantIdKey() {
  return ['api', '/api/v1/Tenant/{tenantId}', 'PUT'] as const
}

export function usePutApiV1TenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tenant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TenantTenantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tenant(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TenantTenantIdKey() {
  return ['api', '/api/v1/Tenant/{tenantId}', 'DELETE'] as const
}

export function useDeleteApiV1TenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tenant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TenantTenantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tenant(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensPlansPlanNameDeleteAllCodespacesKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/deleteAllCodespaces', 'POST'] as const
}

export function usePostApiV1TokensPlansPlanNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TokensPlansPlanNameDeleteAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.plans(params).deleteAllCodespaces.post(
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

export function getPostApiV1TokensPlansPlanNameReadAllCodespacesKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/readAllCodespaces', 'POST'] as const
}

export function usePostApiV1TokensPlansPlanNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TokensPlansPlanNameReadAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.plans(params).readAllCodespaces.post(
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

export function getPostApiV1TokensPlansPlanNameWriteCodespacesKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/writeCodespaces', 'POST'] as const
}

export function usePostApiV1TokensPlansPlanNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TokensPlansPlanNameWriteCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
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
              ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.plans(params).writeCodespaces.post(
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

export function getPostApiV1TokensPlansPlanNameWriteDelegatesKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/writeDelegates', 'POST'] as const
}

export function usePostApiV1TokensPlansPlanNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TokensPlansPlanNameWriteDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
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
              ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.plans(params).writeDelegates.post(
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

export function getPutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}',
    'PUT',
  ] as const
}

export function usePutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/deleteAllCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['deleteAllCodespaces']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['deleteAllCodespaces']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllCodespaces']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .deleteAllCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/deleteAllEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['deleteAllEnvironments']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['deleteAllEnvironments']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllEnvironments']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .deleteAllEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/readAllCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['readAllCodespaces']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['readAllCodespaces']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllCodespaces']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .readAllCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/readAllEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['readAllEnvironments']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['readAllEnvironments']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllEnvironments']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .readAllEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['writeCodespaces']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['writeCodespaces']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeCodespaces']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .writeCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeDelegates',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['writeDelegates']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['writeDelegates']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeDelegates']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .writeDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tokens.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>['providers']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['writeEnvironments']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                >['providers']
              >['plans']
            >['writeEnvironments']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeEnvironments']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.Tokens.subscriptions(params)
          .resourceGroups(params2)
          .providers(params3)
          .plans(params4)
          .writeEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TunnelEnvironmentIdPortInfoKey(
  params: Parameters<typeof client.api.v1.Tunnel>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Tunnel/{environmentId}/portInfo', params, keyArgs] as const
}

export function useGetApiV1TunnelEnvironmentIdPortInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tunnel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TunnelEnvironmentIdPortInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Tunnel(params).portInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TunnelEnvironmentIdPortInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Tunnel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TunnelEnvironmentIdPortInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.Tunnel(params).portInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UserSubscriptionsKey() {
  return ['api', '/api/v1/UserSubscriptions', 'POST'] as const
}

export function usePostApiV1UserSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.UserSubscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.UserSubscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UserSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.UserSubscriptions.post>[0]
        options?: Parameters<typeof client.api.v1.UserSubscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.UserSubscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.UserSubscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.UserSubscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UserSubscriptionsKey() {
  return ['api', '/api/v1/UserSubscriptions', 'DELETE'] as const
}

export function useDeleteApiV1UserSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[0]
      options?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UserSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[0]
        options?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[0]
            options?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.UserSubscriptions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PoolsDefaultKey(
  options?: Parameters<typeof client.api.v1.pools.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/pools/default', keyArgs] as const
}

export function useGetApiV1PoolsDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.pools.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PoolsDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pools.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PoolsDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.pools.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PoolsDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pools.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/SubscriptionLifeCycleNotification',
    'PUT',
  ] as const
}

export function usePutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
            >['SubscriptionLifeCycleNotification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['SubscriptionLifeCycleNotification']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['SubscriptionLifeCycleNotification']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
            >['SubscriptionLifeCycleNotification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['SubscriptionLifeCycleNotification']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['SubscriptionLifeCycleNotification']['put']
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
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['SubscriptionLifeCycleNotification']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['SubscriptionLifeCycleNotification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .providers['GitHub.Network'](params2)
          .SubscriptionLifeCycleNotification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
            >['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
            >['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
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
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .providers['GitHub.Network'](params2)
          .resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    'PUT',
  ] as const
}

export function usePutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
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
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .providers['Microsoft.Codespaces'].plans.SubscriptionLifeCycleNotification.put(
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

export function getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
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
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .providers['Microsoft.Codespaces'].plans.resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    'PUT',
  ] as const
}

export function usePutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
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
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .providers['Microsoft.VSOnline'].plans.SubscriptionLifeCycleNotification.put(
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

export function getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.subscriptions
            >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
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
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .providers['Microsoft.VSOnline'].plans.resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >['resourceReadBegin']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >['resourceReadBegin']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)
          .resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
    'PUT',
  ] as const
}

export function usePutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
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
    getDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
    'PATCH',
  ] as const
}

export function usePatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['patch']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['patch']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['patch']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceCreationCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceCreationCompleted']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceCreationCompleted']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationCompleted']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourceCreationCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceCreationValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceCreationValidate']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceCreationValidate']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationValidate']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourceCreationValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceDeletionCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceDeletionCompleted']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceDeletionCompleted']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionCompleted']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourceDeletionCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceDeletionValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceDeletionValidate']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceDeletionValidate']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionValidate']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourceDeletionValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourcePatchCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourcePatchCompleted']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourcePatchCompleted']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchCompleted']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourcePatchCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourcePatchValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourcePatchValidate']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourcePatchValidate']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchValidate']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourcePatchValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['GitHub.Network']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceReadBegin']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >
            >['resourceReadBegin']['post']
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
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceReadBegin']['post']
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
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['GitHub.Network'](params3)(params4)
          .resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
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
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans.resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}',
    'PUT',
  ] as const
}

export function usePutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteAllCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['deleteAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['deleteAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllCodespaces']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .deleteAllCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteAllEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['deleteAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['deleteAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllEnvironments']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .deleteAllEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readAllCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['readAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['readAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllCodespaces']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .readAllCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readAllEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['readAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['readAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllEnvironments']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .readAllEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readDelegates',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['readDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['readDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readDelegates']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .readDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceCreationCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceCreationCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationCompleted']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .resourceCreationCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceCreationValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceCreationValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationValidate']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .resourceCreationValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceDeletionValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceDeletionValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceDeletionValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceDeletionValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceDeletionValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceDeletionValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceDeletionValidate']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceDeletionValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceDeletionValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .resourceDeletionValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourcePatchCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourcePatchCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourcePatchCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchCompleted']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .resourcePatchCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourcePatchValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourcePatchValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourcePatchValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchValidate']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .resourcePatchValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceReadBegin']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['resourceReadBegin']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceReadBegin']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['writeCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['writeCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeCodespaces']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .writeCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeDelegates',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['writeDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['writeDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeDelegates']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .writeDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['writeEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']
            >['writeEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeEnvironments']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .writeEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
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
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans.resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}',
    'PUT',
  ] as const
}

export function usePutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteAllCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['deleteAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['deleteAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllCodespaces']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .deleteAllCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteAllEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['deleteAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['deleteAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllEnvironments']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .deleteAllEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readAllCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['readAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['readAllCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllCodespaces']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .readAllCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readAllEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['readAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['readAllEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllEnvironments']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .readAllEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readDelegates',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['readDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['readDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readDelegates']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .readDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceCreationCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceCreationCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationCompleted']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .resourceCreationCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceCreationValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceCreationValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationValidate']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .resourceCreationValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceDeletionValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceDeletionValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceDeletionValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceDeletionValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceDeletionValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceDeletionValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceDeletionValidate']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceDeletionValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceDeletionValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .resourceDeletionValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourcePatchCompleted',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourcePatchCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchCompleted']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourcePatchCompleted']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchCompleted']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchCompleted']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .resourcePatchCompleted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourcePatchValidate',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourcePatchValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchValidate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourcePatchValidate']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchValidate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchValidate']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchValidate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .resourcePatchValidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceReadBegin',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceReadBegin']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceReadBegin']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['resourceReadBegin']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceReadBegin']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceReadBegin']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceReadBegin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .resourceReadBegin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeCodespaces',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['writeCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeCodespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['writeCodespaces']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeCodespaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeCodespaces']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeCodespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .writeCodespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeDelegates',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['writeDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['writeDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeDelegates']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .writeDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeEnvironments',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['writeEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeEnvironments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']
            >['writeEnvironments']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeEnvironments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeEnvironments']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .resourceGroups(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .writeEnvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteDelegates',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>
    >['providers']['Microsoft.Codespaces']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>
              >['providers']['Microsoft.Codespaces']['plans']
            >['deleteDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>
              >['providers']['Microsoft.Codespaces']['plans']
            >['deleteDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteDelegates']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)(params2)
          .providers['Microsoft.Codespaces'].plans(params3)
          .deleteDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteDelegates',
    'POST',
  ] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteDelegates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.subscriptions>
    >['providers']['Microsoft.VSOnline']['plans']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>
              >['providers']['Microsoft.VSOnline']['plans']
            >['deleteDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteDelegates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>
              >['providers']['Microsoft.VSOnline']['plans']
            >['deleteDelegates']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteDelegates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteDelegates']['post']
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
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteDelegates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)(params2)
          .providers['Microsoft.VSOnline'].plans(params3)
          .deleteDelegates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TenantTenantIdPoolPoolNameKey(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0],
) {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', params, params2] as const
}

export function useGetApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolPoolNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tenant(params).Pool(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolPoolNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tenant(params).Pool(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TenantTenantIdPoolPoolNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', 'PUT'] as const
}

export function usePutApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TenantTenantIdPoolPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .Pool(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TenantTenantIdPoolPoolNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', 'DELETE'] as const
}

export function useDeleteApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TenantTenantIdPoolPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .Pool(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1TenantTenantIdPoolPoolNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', 'PATCH'] as const
}

export function usePatchApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1TenantTenantIdPoolPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .Pool(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TenantTenantIdPoolGroupPoolGroupNameKey(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0],
) {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', params, params2] as const
}

export function useGetApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolGroupPoolGroupNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .PoolGroup(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolGroupPoolGroupNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .PoolGroup(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TenantTenantIdPoolGroupPoolGroupNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', 'PUT'] as const
}

export function usePutApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TenantTenantIdPoolGroupPoolGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .PoolGroup(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TenantTenantIdPoolGroupPoolGroupNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', 'DELETE'] as const
}

export function useDeleteApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TenantTenantIdPoolGroupPoolGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .PoolGroup(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1TenantTenantIdPoolGroupPoolGroupNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', 'PATCH'] as const
}

export function usePatchApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1TenantTenantIdPoolGroupPoolGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .PoolGroup(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TenantTenantIdPoolPoolNameVmKey(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
) {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm', params, params2] as const
}

export function useGetApiV1TenantTenantIdPoolPoolNameVm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolPoolNameVmKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TenantTenantIdPoolPoolNameVm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolPoolNameVmKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TenantTenantIdPoolPoolNameVmVmNameKey(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
) {
  return [
    'api',
    '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1TenantTenantIdPoolPoolNameVmVmName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolPoolNameVmVmNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TenantTenantIdPoolPoolNameVmVmName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TenantTenantIdPoolPoolNameVmVmNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TenantTenantIdPoolPoolNameVmVmNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}', 'PUT'] as const
}

export function usePutApiV1TenantTenantIdPoolPoolNameVmVmName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TenantTenantIdPoolPoolNameVmVmNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TenantTenantIdPoolPoolNameVmVmNameKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}', 'DELETE'] as const
}

export function useDeleteApiV1TenantTenantIdPoolPoolNameVmVmName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TenantTenantIdPoolPoolNameVmVmNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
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
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStartKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start', 'POST'] as const
}

export function usePostApiV1TenantTenantIdPoolPoolNameVmVmNameStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['start']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
            >['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
            >['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['start']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm(params3)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStopKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop', 'POST'] as const
}

export function usePostApiV1TenantTenantIdPoolPoolNameVmVmNameStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['stop']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tenant>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['stop']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tenant(params)
          .pool(params2)
          .Vm(params3)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2PrebuildsDeleteKey() {
  return ['api', '/api/v2/prebuilds/delete', 'POST'] as const
}

export function usePostApiV2PrebuildsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.prebuilds.delete.post>[0]
      options?: Parameters<typeof client.api.v2.prebuilds.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PrebuildsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.prebuilds.delete.post>[0]
        options?: Parameters<typeof client.api.v2.prebuilds.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.prebuilds.delete.post>[0]
            options?: Parameters<typeof client.api.v2.prebuilds.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.prebuilds.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameKey() {
  return ['api', '/api/v2/prebuilds/repository/{repoId}/branch/{branchName}', 'DELETE'] as const
}

export function useDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.prebuilds.repository>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.prebuilds
          .repository(params)
          .branch(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2PrebuildsTemplatesKey() {
  return ['api', '/api/v2/prebuilds/templates', 'POST'] as const
}

export function usePostApiV2PrebuildsTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.prebuilds.templates.post>[0]
      options?: Parameters<typeof client.api.v2.prebuilds.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PrebuildsTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.prebuilds.templates.post>[0]
        options?: Parameters<typeof client.api.v2.prebuilds.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.prebuilds.templates.post>[0]
            options?: Parameters<typeof client.api.v2.prebuilds.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.prebuilds.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathKey(
  params: Parameters<typeof client.api.v2.prebuilds.templates.skus.repo>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
    >['location']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
      >['location']
    >['devcontainerpath']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
          >['hash']
        >['location']
      >['devcontainerpath']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/prebuilds/templates/skus/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/devcontainerpath/{devContainerPath}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function useGetApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
              >['hash']
            >['location']
          >['devcontainerpath']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.prebuilds.templates.skus.repo>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
    >['location']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
      >['location']
    >['devcontainerpath']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
                  >['hash']
                >['location']
              >['devcontainerpath']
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
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
            >['hash']
          >['location']
        >['devcontainerpath']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathKey(
            params,
            params2,
            params3,
            params4,
            params5,
            clientOptions,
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
                  >['hash']
                >['location']
              >['devcontainerpath']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.prebuilds.templates.skus
          .repo(params)
          .branch(params2)
          .hash(params3)
          .location(params4)
          .devcontainerpath(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
              >['hash']
            >['location']
          >['devcontainerpath']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.prebuilds.templates.skus.repo>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
    >['location']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
      >['location']
    >['devcontainerpath']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
                  >['hash']
                >['location']
              >['devcontainerpath']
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
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
            >['hash']
          >['location']
        >['devcontainerpath']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathKey(
            params,
            params2,
            params3,
            params4,
            params5,
            clientOptions,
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
                  >['hash']
                >['location']
              >['devcontainerpath']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.prebuilds.templates.skus
          .repo(params)
          .branch(params2)
          .hash(params3)
          .location(params4)
          .devcontainerpath(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2PrebuildsTemplatesUpdatemaxversionsKey() {
  return ['api', '/api/v2/prebuilds/templates/updatemaxversions', 'POST'] as const
}

export function usePostApiV2PrebuildsTemplatesUpdatemaxversions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[0]
      options?: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PrebuildsTemplatesUpdatemaxversionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[0]
        options?: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[0]
            options?: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.prebuilds.templates.updatemaxversions.post(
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

export function getPostApiV2PrebuildsTemplatesTemplateIdUpdatestatusKey() {
  return ['api', '/api/v2/prebuilds/templates/{templateId}/updatestatus', 'POST'] as const
}

export function usePostApiV2PrebuildsTemplatesTemplateIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.prebuilds.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PrebuildsTemplatesTemplateIdUpdatestatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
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
              ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.prebuilds
          .templates(params)
          .updatestatus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternalNetmonCorrelationKey(
  options?: Parameters<typeof client.internal.Netmon.correlation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal', '/internal/Netmon/correlation', keyArgs] as const
}

export function useGetInternalNetmonCorrelation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.internal.Netmon.correlation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalNetmonCorrelationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal.Netmon.correlation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalNetmonCorrelation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.internal.Netmon.correlation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalNetmonCorrelationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal.Netmon.correlation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTunnelauthKey(options?: Parameters<typeof client.tunnelauth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tunnelauth', '/tunnelauth', keyArgs] as const
}

export function useGetTunnelauth<
  TError = Exclude<Awaited<ReturnType<typeof client.tunnelauth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tunnelauth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTunnelauthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tunnelauth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTunnelauth<
  TError = Exclude<Awaited<ReturnType<typeof client.tunnelauth.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tunnelauth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTunnelauthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tunnelauth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTunnelauthKey() {
  return ['tunnelauth', '/tunnelauth', 'POST'] as const
}

export function usePostTunnelauth<
  TError = Exclude<Awaited<ReturnType<typeof client.tunnelauth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tunnelauth.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.tunnelauth.post>[0]
      options?: Parameters<typeof client.tunnelauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTunnelauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tunnelauth.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.tunnelauth.post>[0]
        options?: Parameters<typeof client.tunnelauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.tunnelauth.post>[0]
            options?: Parameters<typeof client.tunnelauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tunnelauth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWarmupKey() {
  return ['warmup', '/warmup'] as const
}

export function useGetWarmup<
  TError = Exclude<Awaited<ReturnType<typeof client.warmup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.warmup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWarmupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.warmup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWarmup<
  TError = Exclude<Awaited<ReturnType<typeof client.warmup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.warmup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWarmupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.warmup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
