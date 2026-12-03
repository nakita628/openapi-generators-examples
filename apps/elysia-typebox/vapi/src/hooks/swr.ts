import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAssistantKey() {
  return ['assistant'] as const
}

export function getCallKey() {
  return ['call'] as const
}

export function getCampaignKey() {
  return ['campaign'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getEvalKey() {
  return ['eval'] as const
}

export function getFileKey() {
  return ['file'] as const
}

export function getObservabilityKey() {
  return ['observability'] as const
}

export function getPhoneNumberKey() {
  return ['phone-number'] as const
}

export function getProviderKey() {
  return ['provider'] as const
}

export function getReportingKey() {
  return ['reporting'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getSquadKey() {
  return ['squad'] as const
}

export function getStructuredOutputKey() {
  return ['structured-output'] as const
}

export function getToolKey() {
  return ['tool'] as const
}

export function getTrafficAllocationsKey() {
  return ['traffic-allocations'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getGetAssistantKey(options?: Parameters<typeof client.assistant.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assistant', '/assistant', keyArgs] as const
}

export function useGetAssistant<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assistant.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssistantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assistant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssistant<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assistant.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssistantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.assistant.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assistant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAssistantKey() {
  return ['assistant', '/assistant', 'POST'] as const
}

export function usePostAssistant<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assistant.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assistant.post>[0]
      options?: Parameters<typeof client.assistant.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assistant.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assistant.post>[0]
        options?: Parameters<typeof client.assistant.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assistant.post>[0]
            options?: Parameters<typeof client.assistant.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssistantIdKey(params: Parameters<typeof client.assistant>[0]) {
  return ['assistant', '/assistant/{id}', params] as const
}

export function useGetAssistantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assistant>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAssistantIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assistant(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssistantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assistant>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAssistantIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assistant(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAssistantIdKey() {
  return ['assistant', '/assistant/{id}', 'DELETE'] as const
}

export function useDeleteAssistantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assistant>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assistant>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssistantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assistant>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assistant>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.assistant>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assistant>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAssistantIdKey() {
  return ['assistant', '/assistant/{id}', 'PATCH'] as const
}

export function usePatchAssistantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assistant>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assistant>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.assistant>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAssistantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assistant>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assistant>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.assistant>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assistant>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.assistant>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSquadKey(options?: Parameters<typeof client.squad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['squad', '/squad', keyArgs] as const
}

export function useGetSquad<
  TError = Exclude<Awaited<ReturnType<typeof client.squad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.squad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSquadKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.squad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSquad<
  TError = Exclude<Awaited<ReturnType<typeof client.squad.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.squad.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSquadKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.squad.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.squad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSquadKey() {
  return ['squad', '/squad', 'POST'] as const
}

export function usePostSquad<
  TError = Exclude<Awaited<ReturnType<typeof client.squad.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.squad.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.squad.post>[0]
      options?: Parameters<typeof client.squad.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSquadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.squad.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.squad.post>[0]
        options?: Parameters<typeof client.squad.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.squad.post>[0]
            options?: Parameters<typeof client.squad.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.squad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSquadIdKey(params: Parameters<typeof client.squad>[0]) {
  return ['squad', '/squad/{id}', params] as const
}

export function useGetSquadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.squad>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSquadIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.squad(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSquadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.squad>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSquadIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.squad>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.squad(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSquadIdKey() {
  return ['squad', '/squad/{id}', 'DELETE'] as const
}

export function useDeleteSquadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.squad>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.squad>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSquadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.squad>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.squad>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.squad>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.squad>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.squad>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.squad(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSquadIdKey() {
  return ['squad', '/squad/{id}', 'PATCH'] as const
}

export function usePatchSquadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.squad>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.squad>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.squad>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSquadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.squad>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.squad>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.squad>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.squad>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.squad>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.squad(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallKey(options?: Parameters<typeof client.call.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call', '/call', keyArgs] as const
}

export function useGetCall<
  TError = Exclude<Awaited<ReturnType<typeof client.call.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.call.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCallKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCall<
  TError = Exclude<Awaited<ReturnType<typeof client.call.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.call.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCallKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.call.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallKey() {
  return ['call', '/call', 'POST'] as const
}

export function usePostCall<
  TError = Exclude<Awaited<ReturnType<typeof client.call.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.call.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.call.post>[0]
      options?: Parameters<typeof client.call.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.call.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.call.post>[0]
        options?: Parameters<typeof client.call.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.call.post>[0]
            options?: Parameters<typeof client.call.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.call.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallIdKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}', params] as const
}

export function useGetCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCallIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCallIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.call>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCallIdKey() {
  return ['call', '/call/{id}', 'DELETE'] as const
}

export function useDeleteCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.call>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.call>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCallIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.call>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.call>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.call>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.call>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.call(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCallIdKey() {
  return ['call', '/call/{id}', 'PATCH'] as const
}

export function usePatchCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.call>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.call>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCallIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.call>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.call>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.call>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.call>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.call(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallIdMonoRecordingKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/mono-recording', params] as const
}

export function useGetCallIdMonoRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['mono-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdMonoRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['mono-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdMonoRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['mono-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdMonoRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['mono-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['mono-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallIdStereoRecordingKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/stereo-recording', params] as const
}

export function useGetCallIdStereoRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['stereo-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdStereoRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['stereo-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdStereoRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['stereo-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdStereoRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['stereo-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['stereo-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallIdVideoRecordingKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/video-recording', params] as const
}

export function useGetCallIdVideoRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['video-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdVideoRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['video-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdVideoRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['video-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdVideoRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['video-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['video-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallIdCustomerRecordingKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/customer-recording', params] as const
}

export function useGetCallIdCustomerRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['customer-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdCustomerRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['customer-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdCustomerRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['customer-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdCustomerRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['customer-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['customer-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallIdAssistantRecordingKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/assistant-recording', params] as const
}

export function useGetCallIdAssistantRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['assistant-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdAssistantRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['assistant-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdAssistantRecording<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['assistant-recording']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdAssistantRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['assistant-recording']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['assistant-recording'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallIdPcapKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/pcap', params] as const
}

export function useGetCallIdPcap<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['pcap']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCallIdPcapKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params).pcap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdPcap<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['pcap']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCallIdPcapKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['pcap']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params).pcap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallIdCallLogsKey(params: Parameters<typeof client.call>[0]) {
  return ['call', '/call/{id}/call-logs', params] as const
}

export function useGetCallIdCallLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['call-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdCallLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['call-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallIdCallLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call>['call-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallIdCallLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call>['call-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call(params)['call-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChatKey(options?: Parameters<typeof client.chat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat', keyArgs] as const
}

export function useGetChat<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.chat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChatKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChat<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.chat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChatKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatKey() {
  return ['chat', '/chat', 'POST'] as const
}

export function usePostChat<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chat.post>[0]
      options?: Parameters<typeof client.chat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chat.post>[0]
        options?: Parameters<typeof client.chat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chat.post>[0]
            options?: Parameters<typeof client.chat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatIdKey(params: Parameters<typeof client.chat>[0]) {
  return ['chat', '/chat/{id}', params] as const
}

export function useGetChatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chat>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChatIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chat>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.chat>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChatIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.chat>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChatIdKey() {
  return ['chat', '/chat/{id}', 'DELETE'] as const
}

export function useDeleteChatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.chat>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.chat>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChatIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.chat>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.chat>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.chat>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.chat>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.chat>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatResponsesKey() {
  return ['chat', '/chat/responses', 'POST'] as const
}

export function usePostChatResponses<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.responses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.responses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chat.responses.post>[0]
      options?: Parameters<typeof client.chat.responses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatResponsesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chat.responses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chat.responses.post>[0]
        options?: Parameters<typeof client.chat.responses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chat.responses.post>[0]
            options?: Parameters<typeof client.chat.responses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.responses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCampaignKey(options?: Parameters<typeof client.campaign.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaign', '/campaign', keyArgs] as const
}

export function useGetCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.campaign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.campaign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.campaign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCampaignKey() {
  return ['campaign', '/campaign', 'POST'] as const
}

export function usePostCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.campaign.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.campaign.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.campaign.post>[0]
      options?: Parameters<typeof client.campaign.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCampaignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.campaign.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.campaign.post>[0]
        options?: Parameters<typeof client.campaign.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.campaign.post>[0]
            options?: Parameters<typeof client.campaign.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CampaignKey(options?: Parameters<typeof client.v2.campaign.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/campaign', keyArgs] as const
}

export function useGetV2Campaign<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.campaign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CampaignKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.campaign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Campaign<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.campaign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CampaignKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.campaign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.campaign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CampaignKey() {
  return ['v2', '/v2/campaign', 'POST'] as const
}

export function usePostV2Campaign<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.campaign.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.campaign.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.campaign.post>[0]
      options?: Parameters<typeof client.v2.campaign.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CampaignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.campaign.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.campaign.post>[0]
        options?: Parameters<typeof client.v2.campaign.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.campaign.post>[0]
            options?: Parameters<typeof client.v2.campaign.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.campaign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CampaignIdKey(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/campaign/{id}', params, keyArgs] as const
}

export function useGetV2CampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CampaignIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.campaign(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.campaign>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CampaignIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.campaign(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CampaignIdKey() {
  return ['v2', '/v2/campaign/{id}', 'DELETE'] as const
}

export function useDeleteV2CampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.campaign>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.campaign(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2CampaignIdKey() {
  return ['v2', '/v2/campaign/{id}', 'PATCH'] as const
}

export function usePatchV2CampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.campaign>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.campaign(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCampaignIdKey(params: Parameters<typeof client.campaign>[0]) {
  return ['campaign', '/campaign/{id}', params] as const
}

export function useGetCampaignId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.campaign>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCampaignIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaign(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCampaignId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.campaign>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCampaignIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaign(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCampaignIdKey() {
  return ['campaign', '/campaign/{id}', 'DELETE'] as const
}

export function useDeleteCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaign>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.campaign>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaign>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.campaign>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.campaign>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.campaign>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaign(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCampaignIdKey() {
  return ['campaign', '/campaign/{id}', 'PATCH'] as const
}

export function usePatchCampaignId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaign>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.campaign>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaign>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaign>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.campaign>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.campaign>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaign>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaign(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CampaignIdContactsKey(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/campaign/{id}/contacts', params, keyArgs] as const
}

export function useGetV2CampaignIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CampaignIdContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.campaign(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CampaignIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.campaign>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CampaignIdContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.campaign>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.campaign(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSessionKey(options?: Parameters<typeof client.session.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['session', '/session', keyArgs] as const
}

export function useGetSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.session.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.session.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSessionKey() {
  return ['session', '/session', 'POST'] as const
}

export function usePostSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.session.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.session.post>[0]
      options?: Parameters<typeof client.session.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.session.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.session.post>[0]
        options?: Parameters<typeof client.session.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.session.post>[0]
            options?: Parameters<typeof client.session.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.session.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSessionIdKey(params: Parameters<typeof client.session>[0]) {
  return ['session', '/session/{id}', params] as const
}

export function useGetSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.session>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSessionIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.session(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.session>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSessionIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.session(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSessionIdKey() {
  return ['session', '/session/{id}', 'DELETE'] as const
}

export function useDeleteSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.session>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.session>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.session>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.session>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.session>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.session>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.session(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSessionIdKey() {
  return ['session', '/session/{id}', 'PATCH'] as const
}

export function usePatchSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.session>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.session>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.session>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.session>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.session>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.session>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.session>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.session>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.session(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrafficAllocationsKey(
  options?: Parameters<(typeof client)['traffic-allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-allocations', '/traffic-allocations', keyArgs] as const
}

export function useGetTrafficAllocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['traffic-allocations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficAllocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['traffic-allocations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTrafficAllocationsKey() {
  return ['traffic-allocations', '/traffic-allocations', 'POST'] as const
}

export function usePostTrafficAllocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['traffic-allocations']['post']>[0]
      options?: Parameters<(typeof client)['traffic-allocations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrafficAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['traffic-allocations']['post']>[0]
        options?: Parameters<(typeof client)['traffic-allocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['traffic-allocations']['post']>[0]
            options?: Parameters<(typeof client)['traffic-allocations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['traffic-allocations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrafficAllocationsLatestKey(
  options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-allocations', '/traffic-allocations/latest', keyArgs] as const
}

export function useGetTrafficAllocationsLatest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsLatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'].latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficAllocationsLatest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['traffic-allocations']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsLatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'].latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrafficAllocationsMetricsKey(
  options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-allocations', '/traffic-allocations/metrics', keyArgs] as const
}

export function useGetTrafficAllocationsMetrics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'].metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficAllocationsMetrics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['traffic-allocations']['metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-allocations']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'].metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrafficAllocationsIdKey(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
) {
  return ['traffic-allocations', '/traffic-allocations/{id}', params] as const
}

export function useGetTrafficAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['traffic-allocations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-allocations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['traffic-allocations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-allocations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-allocations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumberKey(
  options?: Parameters<(typeof client)['phone-number']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-number', '/phone-number', keyArgs] as const
}

export function useGetPhoneNumber<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['phone-number']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['phone-number']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['phone-number']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumber<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['phone-number']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['phone-number']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['phone-number']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumberKey() {
  return ['phone-number', '/phone-number', 'POST'] as const
}

export function usePostPhoneNumber<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-number']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['phone-number']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-number']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-number']['post']>[0]
        options?: Parameters<(typeof client)['phone-number']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-number']['post']>[0]
            options?: Parameters<(typeof client)['phone-number']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PhoneNumberKey(
  options?: Parameters<(typeof client.v2)['phone-number']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/phone-number', keyArgs] as const
}

export function useGetV2PhoneNumber<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['phone-number']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PhoneNumberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['phone-number'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PhoneNumber<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['phone-number']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PhoneNumberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['phone-number']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['phone-number'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumberIdKey(params: Parameters<(typeof client)['phone-number']>[0]) {
  return ['phone-number', '/phone-number/{id}', params] as const
}

export function useGetPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneNumberIdKey() {
  return ['phone-number', '/phone-number/{id}', 'DELETE'] as const
}

export function useDeletePhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneNumberIdKey() {
  return ['phone-number', '/phone-number/{id}', 'PATCH'] as const
}

export function usePatchPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['phone-number']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolKey(options?: Parameters<typeof client.tool.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tool', '/tool', keyArgs] as const
}

export function useGetTool<
  TError = Exclude<Awaited<ReturnType<typeof client.tool.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tool.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetToolKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tool.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTool<
  TError = Exclude<Awaited<ReturnType<typeof client.tool.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tool.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetToolKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tool.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tool.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolKey() {
  return ['tool', '/tool', 'POST'] as const
}

export function usePostTool<
  TError = Exclude<Awaited<ReturnType<typeof client.tool.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tool.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tool.post>[0]
      options?: Parameters<typeof client.tool.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tool.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tool.post>[0]
        options?: Parameters<typeof client.tool.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tool.post>[0]
            options?: Parameters<typeof client.tool.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tool.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolIdKey(params: Parameters<typeof client.tool>[0]) {
  return ['tool', '/tool/{id}', params] as const
}

export function useGetToolId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tool>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetToolIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tool(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tool>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetToolIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tool>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tool(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteToolIdKey() {
  return ['tool', '/tool/{id}', 'DELETE'] as const
}

export function useDeleteToolId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tool>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tool>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteToolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tool>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tool>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tool>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tool>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tool>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tool(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchToolIdKey() {
  return ['tool', '/tool/{id}', 'PATCH'] as const
}

export function usePatchToolId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.tool>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tool>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tool>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchToolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tool>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tool>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tool>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tool>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tool>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tool(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileKey(options?: Parameters<typeof client.file.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file', '/file', keyArgs] as const
}

export function useGetFile<
  TError = Exclude<Awaited<ReturnType<typeof client.file.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.file.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFileKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFile<
  TError = Exclude<Awaited<ReturnType<typeof client.file.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.file.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFileKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.file.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFileKey() {
  return ['file', '/file', 'POST'] as const
}

export function usePostFile<
  TError = Exclude<Awaited<ReturnType<typeof client.file.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.file.post>[0]
      options?: Parameters<typeof client.file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.file.post>[0]
        options?: Parameters<typeof client.file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.file.post>[0]
            options?: Parameters<typeof client.file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileIdKey(params: Parameters<typeof client.file>[0]) {
  return ['file', '/file/{id}', params] as const
}

export function useGetFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFileIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFileIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.file>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFileIdKey() {
  return ['file', '/file/{id}', 'DELETE'] as const
}

export function useDeleteFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.file>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.file>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.file>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.file>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.file>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.file>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.file(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFileIdKey() {
  return ['file', '/file/{id}', 'PATCH'] as const
}

export function usePatchFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.file>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.file>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.file>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.file>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.file>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.file>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.file>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.file(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2KnowledgeBaseKey(
  options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/knowledge-base', keyArgs] as const
}

export function useGetV2KnowledgeBase<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KnowledgeBaseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['knowledge-base'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KnowledgeBase<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['knowledge-base']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KnowledgeBaseKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['knowledge-base']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['knowledge-base'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2KnowledgeBaseKey() {
  return ['v2', '/v2/knowledge-base', 'POST'] as const
}

export function usePostV2KnowledgeBase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['knowledge-base']['post']>[0]
      options?: Parameters<(typeof client.v2)['knowledge-base']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2KnowledgeBaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['knowledge-base']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['knowledge-base']['post']>[0]
        options?: Parameters<(typeof client.v2)['knowledge-base']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['knowledge-base']['post']>[0]
            options?: Parameters<(typeof client.v2)['knowledge-base']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['knowledge-base'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2KnowledgeBaseIdFileKey(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
) {
  return ['v2', '/v2/knowledge-base/{id}/file', params] as const
}

export function useGetV2KnowledgeBaseIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KnowledgeBaseIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['knowledge-base'](params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KnowledgeBaseIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KnowledgeBaseIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['knowledge-base'](params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2KnowledgeBaseIdFileKey() {
  return ['v2', '/v2/knowledge-base/{id}/file', 'POST'] as const
}

export function usePostV2KnowledgeBaseIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2KnowledgeBaseIdFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['knowledge-base']>['file']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['knowledge-base'](params).file.post(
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

export function getDeleteV2KnowledgeBaseIdFileFileIdKey() {
  return ['v2', '/v2/knowledge-base/{id}/file/{fileId}', 'DELETE'] as const
}

export function useDeleteV2KnowledgeBaseIdFileFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2KnowledgeBaseIdFileFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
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
              ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['knowledge-base'](params)
          .file(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2KnowledgeBaseIdFileFileIdRetryKey() {
  return ['v2', '/v2/knowledge-base/{id}/file/{fileId}/retry', 'POST'] as const
}

export function usePostV2KnowledgeBaseIdFileFileIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['file']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2KnowledgeBaseIdFileFileIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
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
              ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['file']>['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['knowledge-base'](params)
          .file(params2)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2KnowledgeBaseIdKey(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
) {
  return ['v2', '/v2/knowledge-base/{id}', params] as const
}

export function useGetV2KnowledgeBaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KnowledgeBaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['knowledge-base'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KnowledgeBaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KnowledgeBaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['knowledge-base'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2KnowledgeBaseIdKey() {
  return ['v2', '/v2/knowledge-base/{id}', 'DELETE'] as const
}

export function useDeleteV2KnowledgeBaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2KnowledgeBaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['knowledge-base'](params).delete(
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

export function getPatchV2KnowledgeBaseIdKey() {
  return ['v2', '/v2/knowledge-base/{id}', 'PATCH'] as const
}

export function usePatchV2KnowledgeBaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['knowledge-base']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2KnowledgeBaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['knowledge-base']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['knowledge-base'](params).patch(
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

export function getGetStructuredOutputKey(
  options?: Parameters<(typeof client)['structured-output']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structured-output', '/structured-output', keyArgs] as const
}

export function useGetStructuredOutput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['structured-output']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['structured-output']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStructuredOutputKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['structured-output'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStructuredOutput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['structured-output']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['structured-output']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStructuredOutputKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['structured-output']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['structured-output'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStructuredOutputKey() {
  return ['structured-output', '/structured-output', 'POST'] as const
}

export function usePostStructuredOutput<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['structured-output']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['structured-output']['post']>[0]
      options?: Parameters<(typeof client)['structured-output']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStructuredOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['structured-output']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['structured-output']['post']>[0]
        options?: Parameters<(typeof client)['structured-output']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['structured-output']['post']>[0]
            options?: Parameters<(typeof client)['structured-output']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['structured-output'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStructuredOutputIdKey(
  params: Parameters<(typeof client)['structured-output']>[0],
) {
  return ['structured-output', '/structured-output/{id}', params] as const
}

export function useGetStructuredOutputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['structured-output']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStructuredOutputIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['structured-output'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStructuredOutputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['structured-output']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStructuredOutputIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['structured-output'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteStructuredOutputIdKey() {
  return ['structured-output', '/structured-output/{id}', 'DELETE'] as const
}

export function useDeleteStructuredOutputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStructuredOutputIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['structured-output']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['structured-output'](params).delete(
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

export function getPatchStructuredOutputIdKey() {
  return ['structured-output', '/structured-output/{id}', 'PATCH'] as const
}

export function usePatchStructuredOutputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['structured-output']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchStructuredOutputIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['structured-output']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client)['structured-output']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['structured-output'](params).patch(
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

export function getPostStructuredOutputRunKey() {
  return ['structured-output', '/structured-output/run', 'POST'] as const
}

export function usePostStructuredOutputRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['structured-output']['run']['post']>[0]
      options?: Parameters<(typeof client)['structured-output']['run']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStructuredOutputRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['structured-output']['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['structured-output']['run']['post']>[0]
        options?: Parameters<(typeof client)['structured-output']['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['structured-output']['run']['post']>[0]
            options?: Parameters<(typeof client)['structured-output']['run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['structured-output'].run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationPersonalityKey(
  options?: Parameters<typeof client.eval.simulation.personality.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/personality', keyArgs] as const
}

export function useGetEvalSimulationPersonality<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.personality.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationPersonalityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.personality.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationPersonality<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.personality.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationPersonalityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.personality.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.personality.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalSimulationPersonalityKey() {
  return ['eval', '/eval/simulation/personality', 'POST'] as const
}

export function usePostEvalSimulationPersonality<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.personality.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.personality.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.personality.post>[0]
      options?: Parameters<typeof client.eval.simulation.personality.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationPersonalityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.personality.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.personality.post>[0]
        options?: Parameters<typeof client.eval.simulation.personality.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.personality.post>[0]
            options?: Parameters<typeof client.eval.simulation.personality.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.personality.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationPersonalityIdKey(
  params: Parameters<typeof client.eval.simulation.personality>[0],
) {
  return ['eval', '/eval/simulation/personality/{id}', params] as const
}

export function useGetEvalSimulationPersonalityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationPersonalityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.personality(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationPersonalityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationPersonalityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.personality(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvalSimulationPersonalityIdKey() {
  return ['eval', '/eval/simulation/personality/{id}', 'DELETE'] as const
}

export function useDeleteEvalSimulationPersonalityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvalSimulationPersonalityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .personality(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvalSimulationPersonalityIdKey() {
  return ['eval', '/eval/simulation/personality/{id}', 'PATCH'] as const
}

export function usePatchEvalSimulationPersonalityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.personality>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationPersonalityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.personality>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.personality>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .personality(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationScenarioKey(
  options?: Parameters<typeof client.eval.simulation.scenario.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/scenario', keyArgs] as const
}

export function useGetEvalSimulationScenario<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.scenario.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationScenarioKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.scenario.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationScenario<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.scenario.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationScenarioKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.scenario.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.scenario.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalSimulationScenarioKey() {
  return ['eval', '/eval/simulation/scenario', 'POST'] as const
}

export function usePostEvalSimulationScenario<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.scenario.post>[0]
      options?: Parameters<typeof client.eval.simulation.scenario.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationScenarioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.scenario.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.scenario.post>[0]
        options?: Parameters<typeof client.eval.simulation.scenario.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.scenario.post>[0]
            options?: Parameters<typeof client.eval.simulation.scenario.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.scenario.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationScenarioIdKey(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
) {
  return ['eval', '/eval/simulation/scenario/{id}', params] as const
}

export function useGetEvalSimulationScenarioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationScenarioIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.scenario(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationScenarioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationScenarioIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.scenario(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvalSimulationScenarioIdKey() {
  return ['eval', '/eval/simulation/scenario/{id}', 'DELETE'] as const
}

export function useDeleteEvalSimulationScenarioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvalSimulationScenarioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .scenario(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvalSimulationScenarioIdKey() {
  return ['eval', '/eval/simulation/scenario/{id}', 'PATCH'] as const
}

export function usePatchEvalSimulationScenarioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.scenario>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationScenarioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.scenario>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.scenario>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .scenario(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationRunKey(
  options?: Parameters<typeof client.eval.simulation.run.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/run', keyArgs] as const
}

export function useGetEvalSimulationRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.run.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.run.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eval.simulation.run.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.run.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.run.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.run.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eval.simulation.run.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.run.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalSimulationRunKey() {
  return ['eval', '/eval/simulation/run', 'POST'] as const
}

export function usePostEvalSimulationRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.run.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.run.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.run.post>[0]
      options?: Parameters<typeof client.eval.simulation.run.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eval.simulation.run.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.run.post>[0]
        options?: Parameters<typeof client.eval.simulation.run.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.run.post>[0]
            options?: Parameters<typeof client.eval.simulation.run.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationRunIdKey(
  params: Parameters<typeof client.eval.simulation.run>[0],
) {
  return ['eval', '/eval/simulation/run/{id}', params] as const
}

export function useGetEvalSimulationRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.run(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.run(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchEvalSimulationRunIdKey() {
  return ['eval', '/eval/simulation/run/{id}', 'PATCH'] as const
}

export function usePatchEvalSimulationRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.run>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .run(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationRunIdItemKey(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/run/{id}/item', params, keyArgs] as const
}

export function useGetEvalSimulationRunIdItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunIdItemKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.run(params).item.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationRunIdItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.run>['item']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunIdItemKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.run(params).item.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEvalSimulationRunIdItemItemIdKey(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
) {
  return ['eval', '/eval/simulation/run/{id}/item/{itemId}', params, params2] as const
}

export function useGetEvalSimulationRunIdItemItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunIdItemItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation
          .run(params)
          .item(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationRunIdItemItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationRunIdItemItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation
          .run(params)
          .item(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchEvalSimulationRunIdItemItemIdKey() {
  return ['eval', '/eval/simulation/run/{id}/item/{itemId}', 'PATCH'] as const
}

export function usePatchEvalSimulationRunIdItemItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationRunIdItemItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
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
              ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .run(params)
          .item(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEvalSimulationRunIdItemItemIdGenerateKey() {
  return ['eval', '/eval/simulation/run/{id}/item/{itemId}/generate', 'POST'] as const
}

export function usePostEvalSimulationRunIdItemItemIdGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.run>[0],
  params2: Parameters<ReturnType<typeof client.eval.simulation.run>['item']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationRunIdItemItemIdGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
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
              ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.eval.simulation.run>['item']>['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .run(params)
          .item(params2)
          .generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationSuiteKey(
  options?: Parameters<typeof client.eval.simulation.suite.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation/suite', keyArgs] as const
}

export function useGetEvalSimulationSuite<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.suite.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationSuiteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.suite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationSuite<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.suite.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.suite.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationSuiteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.suite.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.suite.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalSimulationSuiteKey() {
  return ['eval', '/eval/simulation/suite', 'POST'] as const
}

export function usePostEvalSimulationSuite<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.suite.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.suite.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.suite.post>[0]
      options?: Parameters<typeof client.eval.simulation.suite.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationSuiteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.suite.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.suite.post>[0]
        options?: Parameters<typeof client.eval.simulation.suite.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.suite.post>[0]
            options?: Parameters<typeof client.eval.simulation.suite.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.suite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEvalSimulationSuiteIdDuplicateKey() {
  return ['eval', '/eval/simulation/suite/{id}/duplicate', 'POST'] as const
}

export function usePostEvalSimulationSuiteIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationSuiteIdDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']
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
              ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eval.simulation.suite>['duplicate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .suite(params)
          .duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationSuiteIdKey(
  params: Parameters<typeof client.eval.simulation.suite>[0],
) {
  return ['eval', '/eval/simulation/suite/{id}', params] as const
}

export function useGetEvalSimulationSuiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationSuiteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.suite(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationSuiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationSuiteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.suite(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvalSimulationSuiteIdKey() {
  return ['eval', '/eval/simulation/suite/{id}', 'DELETE'] as const
}

export function useDeleteEvalSimulationSuiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvalSimulationSuiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .suite(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvalSimulationSuiteIdKey() {
  return ['eval', '/eval/simulation/suite/{id}', 'PATCH'] as const
}

export function usePatchEvalSimulationSuiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.suite>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationSuiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.suite>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation.suite>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation
          .suite(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEvalSimulationOnboardingRequirementsKey() {
  return ['eval', '/eval/simulation/onboarding/requirements', 'POST'] as const
}

export function usePostEvalSimulationOnboardingRequirements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[0]
      options?: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationOnboardingRequirementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.onboarding.requirements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[0]
        options?: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[0]
            options?: Parameters<typeof client.eval.simulation.onboarding.requirements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.onboarding.requirements.post(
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

export function getPostEvalSimulationOnboardingSuiteKey() {
  return ['eval', '/eval/simulation/onboarding/suite', 'POST'] as const
}

export function usePostEvalSimulationOnboardingSuite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.onboarding.suite.post>[0]
      options?: Parameters<typeof client.eval.simulation.onboarding.suite.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationOnboardingSuiteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.onboarding.suite.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.onboarding.suite.post>[0]
        options?: Parameters<typeof client.eval.simulation.onboarding.suite.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.onboarding.suite.post>[0]
            options?: Parameters<typeof client.eval.simulation.onboarding.suite.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.onboarding.suite.post(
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

export function getPatchEvalSimulationOnboardingSuiteSuiteIdKey() {
  return ['eval', '/eval/simulation/onboarding/suite/{suiteId}', 'PATCH'] as const
}

export function usePatchEvalSimulationOnboardingSuiteSuiteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation.onboarding.suite>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationOnboardingSuiteSuiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.eval.simulation.onboarding.suite>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.onboarding
          .suite(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationKey(
  options?: Parameters<typeof client.eval.simulation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/simulation', keyArgs] as const
}

export function useGetEvalSimulation<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulation<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eval.simulation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalSimulationKey() {
  return ['eval', '/eval/simulation', 'POST'] as const
}

export function usePostEvalSimulation<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.simulation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.simulation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.simulation.post>[0]
      options?: Parameters<typeof client.eval.simulation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalSimulationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eval.simulation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.simulation.post>[0]
        options?: Parameters<typeof client.eval.simulation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.simulation.post>[0]
            options?: Parameters<typeof client.eval.simulation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalSimulationConcurrencyKey() {
  return ['eval', '/eval/simulation/concurrency'] as const
}

export function useGetEvalSimulationConcurrency<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.concurrency.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationConcurrencyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.concurrency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationConcurrency<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.simulation.concurrency.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationConcurrencyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eval.simulation.concurrency.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation.concurrency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEvalSimulationIdKey(params: Parameters<typeof client.eval.simulation>[0]) {
  return ['eval', '/eval/simulation/{id}', params] as const
}

export function useGetEvalSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.simulation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalSimulationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.simulation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvalSimulationIdKey() {
  return ['eval', '/eval/simulation/{id}', 'DELETE'] as const
}

export function useDeleteEvalSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvalSimulationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvalSimulationIdKey() {
  return ['eval', '/eval/simulation/{id}', 'PATCH'] as const
}

export function usePatchEvalSimulationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.simulation>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalSimulationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.simulation>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.eval.simulation>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.simulation(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportingInsightKey(
  options?: Parameters<typeof client.reporting.insight.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reporting', '/reporting/insight', keyArgs] as const
}

export function useGetReportingInsight<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reporting.insight.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingInsightKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.insight.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportingInsight<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reporting.insight.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingInsightKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reporting.insight.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.insight.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReportingInsightKey() {
  return ['reporting', '/reporting/insight', 'POST'] as const
}

export function usePostReportingInsight<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.insight.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.insight.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.insight.post>[0]
      options?: Parameters<typeof client.reporting.insight.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingInsightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reporting.insight.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.insight.post>[0]
        options?: Parameters<typeof client.reporting.insight.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.insight.post>[0]
            options?: Parameters<typeof client.reporting.insight.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.insight.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportingInsightIdKey(
  params: Parameters<typeof client.reporting.insight>[0],
) {
  return ['reporting', '/reporting/insight/{id}', params] as const
}

export function useGetReportingInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reporting.insight>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingInsightIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.insight(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportingInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reporting.insight>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingInsightIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.insight(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteReportingInsightIdKey() {
  return ['reporting', '/reporting/insight/{id}', 'DELETE'] as const
}

export function useDeleteReportingInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReportingInsightIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reporting.insight>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.insight(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchReportingInsightIdKey() {
  return ['reporting', '/reporting/insight/{id}', 'PATCH'] as const
}

export function usePatchReportingInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchReportingInsightIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.reporting.insight>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.insight(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportingInsightIdRunKey() {
  return ['reporting', '/reporting/insight/{id}/run', 'POST'] as const
}

export function usePostReportingInsightIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.insight>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingInsightIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.insight>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.reporting.insight>['run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting
          .insight(params)
          .run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportingInsightPreviewKey() {
  return ['reporting', '/reporting/insight/preview', 'POST'] as const
}

export function usePostReportingInsightPreview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.insight.preview.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.insight.preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.insight.preview.post>[0]
      options?: Parameters<typeof client.reporting.insight.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingInsightPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.insight.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.insight.preview.post>[0]
        options?: Parameters<typeof client.reporting.insight.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.insight.preview.post>[0]
            options?: Parameters<typeof client.reporting.insight.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.insight.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportingBoardKey(
  options?: Parameters<typeof client.reporting.board.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reporting', '/reporting/board', keyArgs] as const
}

export function useGetReportingBoard<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reporting.board.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingBoardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportingBoard<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reporting.board.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingBoardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reporting.board.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.board.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReportingBoardKey() {
  return ['reporting', '/reporting/board', 'POST'] as const
}

export function usePostReportingBoard<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.board.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.board.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.board.post>[0]
      options?: Parameters<typeof client.reporting.board.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingBoardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reporting.board.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.board.post>[0]
        options?: Parameters<typeof client.reporting.board.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.board.post>[0]
            options?: Parameters<typeof client.reporting.board.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.board.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportingBoardDefaultMetricsOverviewKey() {
  return ['reporting', '/reporting/board/default/metrics-overview'] as const
}

export function useGetReportingBoardDefaultMetricsOverview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.reporting.board.default)['metrics-overview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingBoardDefaultMetricsOverviewKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.reporting.board.default['metrics-overview'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportingBoardDefaultMetricsOverview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.reporting.board.default)['metrics-overview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingBoardDefaultMetricsOverviewKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.reporting.board.default)['metrics-overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.reporting.board.default['metrics-overview'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportingBoardIdKey(params: Parameters<typeof client.reporting.board>[0]) {
  return ['reporting', '/reporting/board/{id}', params] as const
}

export function useGetReportingBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reporting.board>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingBoardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.board(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportingBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reporting.board>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportingBoardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reporting.board(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteReportingBoardIdKey() {
  return ['reporting', '/reporting/board/{id}', 'DELETE'] as const
}

export function useDeleteReportingBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReportingBoardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reporting.board>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.board(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchReportingBoardIdKey() {
  return ['reporting', '/reporting/board/{id}', 'PATCH'] as const
}

export function usePatchReportingBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reporting.board>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reporting.board>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.board>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchReportingBoardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reporting.board>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reporting.board>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.reporting.board>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.reporting.board>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.reporting.board>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.board(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalKey(options?: Parameters<typeof client.eval.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval', keyArgs] as const
}

export function useGetEval<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEvalKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEval<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEvalKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eval.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalKey() {
  return ['eval', '/eval', 'POST'] as const
}

export function usePostEval<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.post>[0]
      options?: Parameters<typeof client.eval.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eval.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.post>[0]
        options?: Parameters<typeof client.eval.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.post>[0]
            options?: Parameters<typeof client.eval.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalIdKey(params: Parameters<typeof client.eval>[0]) {
  return ['eval', '/eval/{id}', params] as const
}

export function useGetEvalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEvalIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEvalIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.eval>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvalIdKey() {
  return ['eval', '/eval/{id}', 'DELETE'] as const
}

export function useDeleteEvalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eval>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvalIdKey() {
  return ['eval', '/eval/{id}', 'PATCH'] as const
}

export function usePatchEvalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.eval>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eval>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.eval>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eval>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.eval>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalRunIdKey(params: Parameters<typeof client.eval.run>[0]) {
  return ['eval', '/eval/run/{id}', params] as const
}

export function useGetEvalRunId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.run>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEvalRunIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.run(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalRunId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eval.run>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEvalRunIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.run>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.run(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvalRunIdKey() {
  return ['eval', '/eval/run/{id}', 'DELETE'] as const
}

export function useDeleteEvalRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eval.run>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.run>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.run>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvalRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eval.run>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eval.run>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eval.run>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eval.run>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eval.run>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.run(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEvalRunKey(options?: Parameters<typeof client.eval.run.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eval', '/eval/run', keyArgs] as const
}

export function useGetEvalRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.run.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalRunKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.run.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvalRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eval.run.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvalRunKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eval.run.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eval.run.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvalRunKey() {
  return ['eval', '/eval/run', 'POST'] as const
}

export function usePostEvalRun<
  TError = Exclude<Awaited<ReturnType<typeof client.eval.run.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eval.run.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eval.run.post>[0]
      options?: Parameters<typeof client.eval.run.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvalRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eval.run.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eval.run.post>[0]
        options?: Parameters<typeof client.eval.run.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eval.run.post>[0]
            options?: Parameters<typeof client.eval.run.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eval.run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetObservabilityScorecardIdKey(
  params: Parameters<typeof client.observability.scorecard>[0],
) {
  return ['observability', '/observability/scorecard/{id}', params] as const
}

export function useGetObservabilityScorecardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.observability.scorecard>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObservabilityScorecardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.observability.scorecard(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObservabilityScorecardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.observability.scorecard>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObservabilityScorecardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.observability.scorecard(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteObservabilityScorecardIdKey() {
  return ['observability', '/observability/scorecard/{id}', 'DELETE'] as const
}

export function useDeleteObservabilityScorecardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteObservabilityScorecardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.observability.scorecard>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.observability
          .scorecard(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchObservabilityScorecardIdKey() {
  return ['observability', '/observability/scorecard/{id}', 'PATCH'] as const
}

export function usePatchObservabilityScorecardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.observability.scorecard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchObservabilityScorecardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.observability.scorecard>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.observability.scorecard>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.observability
          .scorecard(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetObservabilityScorecardKey(
  options?: Parameters<typeof client.observability.scorecard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['observability', '/observability/scorecard', keyArgs] as const
}

export function useGetObservabilityScorecard<
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.observability.scorecard.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.observability.scorecard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObservabilityScorecardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.observability.scorecard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.observability.scorecard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObservabilityScorecard<
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.observability.scorecard.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.observability.scorecard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObservabilityScorecardKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.observability.scorecard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.observability.scorecard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostObservabilityScorecardKey() {
  return ['observability', '/observability/scorecard', 'POST'] as const
}

export function usePostObservabilityScorecard<
  TError = Exclude<Awaited<ReturnType<typeof client.observability.scorecard.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.observability.scorecard.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.observability.scorecard.post>[0]
      options?: Parameters<typeof client.observability.scorecard.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObservabilityScorecardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.observability.scorecard.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.observability.scorecard.post>[0]
        options?: Parameters<typeof client.observability.scorecard.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.observability.scorecard.post>[0]
            options?: Parameters<typeof client.observability.scorecard.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.observability.scorecard.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProviderProviderResourceNameKey(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provider', '/provider/{provider}/{resourceName}', params, params2, keyArgs] as const
}

export function useGetProviderProviderResourceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderProviderResourceNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.provider(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviderProviderResourceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.provider>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderProviderResourceNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.provider(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProviderProviderResourceNameKey() {
  return ['provider', '/provider/{provider}/{resourceName}', 'POST'] as const
}

export function usePostProviderProviderResourceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProviderProviderResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.provider>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.provider>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.provider(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProviderProviderResourceNameIdKey(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
) {
  return ['provider', '/provider/{provider}/{resourceName}/{id}', params, params2, params3] as const
}

export function useGetProviderProviderResourceNameId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderProviderResourceNameIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.provider(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviderProviderResourceNameId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProviderProviderResourceNameIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.provider(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProviderProviderResourceNameIdKey() {
  return ['provider', '/provider/{provider}/{resourceName}/{id}', 'DELETE'] as const
}

export function useDeleteProviderProviderResourceNameId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProviderProviderResourceNameIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.provider>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .provider(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProviderProviderResourceNameIdKey() {
  return ['provider', '/provider/{provider}/{resourceName}/{id}', 'PATCH'] as const
}

export function usePatchProviderProviderResourceNameId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.provider>[0],
  params2: Parameters<ReturnType<typeof client.provider>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.provider>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProviderProviderResourceNameIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']>[1]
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
              ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.provider>>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .provider(params)(params2)(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnalyticsKey() {
  return ['analytics', '/analytics', 'POST'] as const
}

export function usePostAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.analytics.post>[0]
      options?: Parameters<typeof client.analytics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalyticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.analytics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.analytics.post>[0]
        options?: Parameters<typeof client.analytics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.analytics.post>[0]
            options?: Parameters<typeof client.analytics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.analytics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
