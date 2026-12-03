import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAutomationKey() {
  return ['automation'] as const
}

export function getGetAutomationActions202609AppIdKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/actions/2026-09/{appId}', params, keyArgs] as const
}

export function useGetAutomationActions202609AppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationActions202609AppIdKey() {
  return ['automation', '/automation/actions/2026-09/{appId}', 'POST'] as const
}

export function usePostAutomationActions202609AppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationActions202609AppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.automation.actions)['2026-09']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params).post(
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

export function getGetAutomationActions202609AppIdDefinitionIdKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAutomationActions202609AppIdDefinitionIdKey() {
  return ['automation', '/automation/actions/2026-09/{appId}/{definitionId}', 'DELETE'] as const
}

export function useDeleteAutomationActions202609AppIdDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationActions202609AppIdDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2).delete(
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

export function getPatchAutomationActions202609AppIdDefinitionIdKey() {
  return ['automation', '/automation/actions/2026-09/{appId}/{definitionId}', 'PATCH'] as const
}

export function usePatchAutomationActions202609AppIdDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAutomationActions202609AppIdDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2).patch(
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

export function getGetAutomationActions202609AppIdDefinitionIdFunctionsKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions',
    params,
    params2,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionIdFunctions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdFunctionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionIdFunctions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdFunctionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey(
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey(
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    'PUT',
  ] as const
}

export function usePutAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    'DELETE',
  ] as const
}

export function useDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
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
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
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
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    'PUT',
  ] as const
}

export function usePutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
    customKey ?? getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    'DELETE',
  ] as const
}

export function useDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
    getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .functions(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationActions202609AppIdDefinitionIdRequiresObjectKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
    params,
    params2,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionIdRequiresObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.automation.actions)['2026-09']>
      >['requires-object']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdRequiresObjectKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2)['requires-object'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionIdRequiresObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.automation.actions)['2026-09']>
      >['requires-object']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdRequiresObjectKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2)['requires-object'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationActions202609AppIdDefinitionIdRequiresObjectKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
    'POST',
  ] as const
}

export function usePostAutomationActions202609AppIdDefinitionIdRequiresObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.automation.actions)['2026-09']>
          >['requires-object']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.automation.actions)['2026-09']>
          >['requires-object']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationActions202609AppIdDefinitionIdRequiresObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.automation.actions)['2026-09']>
          >['requires-object']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.automation.actions)['2026-09']>
          >['requires-object']['post']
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
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['requires-object']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['requires-object']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)[
          'requires-object'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationActions202609AppIdDefinitionIdRevisionsKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/revisions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdRevisionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdRevisionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation.actions['2026-09'](params)(params2).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/revisions/{revisionId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAutomationActions202609AppIdDefinitionIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdKey(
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .revisions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationActions202609AppIdDefinitionIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdKey(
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
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.actions['2026-09'](params)(params2)
          .revisions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationActionsCallbacks202609CompleteKey() {
  return ['automation', '/automation/actions/callbacks/2026-09/complete', 'POST'] as const
}

export function usePostAutomationActionsCallbacks202609Complete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
      >[0]
      options?: Parameters<
        (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationActionsCallbacks202609CompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
        >[0]
        options?: Parameters<
          (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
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
              (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
            >[0]
            options?: Parameters<
              (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions.callbacks['2026-09'].complete.post(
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

export function getPostAutomationActionsCallbacks202609CallbackIdCompleteKey() {
  return [
    'automation',
    '/automation/actions/callbacks/2026-09/{callbackId}/complete',
    'POST',
  ] as const
}

export function usePostAutomationActionsCallbacks202609CallbackIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions.callbacks)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationActionsCallbacks202609CallbackIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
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
                (typeof client.automation.actions.callbacks)['2026-09']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.automation.actions.callbacks)['2026-09']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.actions.callbacks['2026-09'](
          params,
        ).complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
