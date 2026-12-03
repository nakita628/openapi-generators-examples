import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1VariablesKeyKey(params: Parameters<typeof client.v1.variables>[0]) {
  return ['v1', '/v1/variables/{key}', params] as const
}

export function useGetV1VariablesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.variables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VariablesKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.variables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VariablesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.variables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VariablesKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.variables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1VariablesKeyKey() {
  return ['v1', '/v1/variables/{key}', 'PUT'] as const
}

export function usePutV1VariablesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.variables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1VariablesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.variables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.variables>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.variables(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1VariablesKeyKey() {
  return ['v1', '/v1/variables/{key}', 'DELETE'] as const
}

export function useDeleteV1VariablesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1VariablesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.variables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1GoalsKey(options?: Parameters<typeof client.v1.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/goals', keyArgs] as const
}

export function useGetV1Goals<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.goals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.goals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GoalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.goals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Goals<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.goals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.goals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GoalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.goals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsWorkflowKeyKey(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/{workflow_key}', params, keyArgs] as const
}

export function useGetV1WorkflowsWorkflowKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsWorkflowKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsWorkflowKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsWorkflowKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowKeyKey() {
  return ['v1', '/v1/workflows/{workflow_key}', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1WorkflowsWorkflowKeyKey() {
  return ['v1', '/v1/workflows/{workflow_key}', 'DELETE'] as const
}

export function useDeleteV1WorkflowsWorkflowKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WorkflowsWorkflowKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CommitsIdKey(params: Parameters<typeof client.v1.commits>[0]) {
  return ['v1', '/v1/commits/{id}', params] as const
}

export function useGetV1CommitsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.commits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.commits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CommitsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CommitsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.commits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.commits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CommitsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SourcesKeyStatusKey(
  params: Parameters<typeof client.v1.sources>[0],
  options?: Parameters<ReturnType<typeof client.v1.sources>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}/status', params, keyArgs] as const
}

export function useGetV1SourcesKeyStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourcesKeyStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PartialsPartialKeyValidateKey() {
  return ['v1', '/v1/partials/{partial_key}/validate', 'PUT'] as const
}

export function usePutV1PartialsPartialKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PartialsPartialKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.partials(params).validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ChannelProvidersKey() {
  return ['v1', '/v1/channel_providers'] as const
}

export function useGetV1ChannelProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channel_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.channel_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.channel_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ChannelProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.channel_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChannelProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channel_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.channel_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.channel_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ChannelProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.channel_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WhoamiKey() {
  return ['v1', '/v1/whoami'] as const
}

export function useGetV1Whoami<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Whoami<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SourcesKey(options?: Parameters<typeof client.v1.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources', keyArgs] as const
}

export function useGetV1Sources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Sources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmailLayoutsPreviewKey() {
  return ['v1', '/v1/email_layouts/preview', 'POST'] as const
}

export function usePostV1EmailLayoutsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.email_layouts.preview.post>[0]
      options?: Parameters<typeof client.v1.email_layouts.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailLayoutsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.email_layouts.preview.post>[0]
        options?: Parameters<typeof client.v1.email_layouts.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.email_layouts.preview.post>[0]
            options?: Parameters<typeof client.v1.email_layouts.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email_layouts.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowKeyValidateKey() {
  return ['v1', '/v1/workflows/{workflow_key}/validate', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessageTypesKey(
  options?: Parameters<typeof client.v1.message_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/message_types', keyArgs] as const
}

export function useGetV1MessageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.message_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.message_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessageTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.message_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.message_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.message_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessageTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.message_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1GoalsGoalKeyKey(
  params: Parameters<typeof client.v1.goals>[0],
  options?: Parameters<ReturnType<typeof client.v1.goals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/goals/{goal_key}', params, keyArgs] as const
}

export function useGetV1GoalsGoalKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.goals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GoalsGoalKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.goals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GoalsGoalKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.goals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GoalsGoalKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.goals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1GoalsGoalKeyKey() {
  return ['v1', '/v1/goals/{goal_key}', 'PUT'] as const
}

export function usePutV1GoalsGoalKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.goals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GoalsGoalKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.goals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.goals>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.goals(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1GoalsGoalKeyKey() {
  return ['v1', '/v1/goals/{goal_key}', 'DELETE'] as const
}

export function useDeleteV1GoalsGoalKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1GoalsGoalKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.goals(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EnvironmentsKey(
  options?: Parameters<typeof client.v1.environments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/environments', keyArgs] as const
}

export function useGetV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EnvironmentsKey() {
  return ['v1', '/v1/environments', 'POST'] as const
}

export function usePostV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.environments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.environments.post>[0]
      options?: Parameters<typeof client.v1.environments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.environments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.environments.post>[0]
        options?: Parameters<typeof client.v1.environments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.environments.post>[0]
            options?: Parameters<typeof client.v1.environments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AssetsAssetIdKey() {
  return ['v1', '/v1/assets/{asset_id}', 'DELETE'] as const
}

export function useDeleteV1AssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AssetsAssetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.assets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AssetsKey(options?: Parameters<typeof client.v1.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assets', keyArgs] as const
}

export function useGetV1Assets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.assets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Assets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.assets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AssetsKey() {
  return ['v1', '/v1/assets', 'POST'] as const
}

export function usePostV1Assets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.assets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.assets.post>[0]
      options?: Parameters<typeof client.v1.assets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.assets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.assets.post>[0]
        options?: Parameters<typeof client.v1.assets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.assets.post>[0]
            options?: Parameters<typeof client.v1.assets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BroadcastsBroadcastKeyKey(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: Parameters<ReturnType<typeof client.v1.broadcasts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/broadcasts/{broadcast_key}', params, keyArgs] as const
}

export function useGetV1BroadcastsBroadcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.broadcasts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BroadcastsBroadcastKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.broadcasts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BroadcastsBroadcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.broadcasts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BroadcastsBroadcastKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.broadcasts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1BroadcastsBroadcastKeyKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}', 'PUT'] as const
}

export function usePutV1BroadcastsBroadcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BroadcastsBroadcastKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.broadcasts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BroadcastsBroadcastKeyKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}', 'DELETE'] as const
}

export function useDeleteV1BroadcastsBroadcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BroadcastsBroadcastKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.broadcasts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FeedbackKey() {
  return ['v1', '/v1/feedback', 'POST'] as const
}

export function usePostV1Feedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.feedback.post>[0]
      options?: Parameters<typeof client.v1.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.feedback.post>[0]
        options?: Parameters<typeof client.v1.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.feedback.post>[0]
            options?: Parameters<typeof client.v1.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesPreviewKey() {
  return ['v1', '/v1/templates/preview', 'POST'] as const
}

export function usePostV1TemplatesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.templates.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.templates.preview.post>[0]
      options?: Parameters<typeof client.v1.templates.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.templates.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.templates.preview.post>[0]
        options?: Parameters<typeof client.v1.templates.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.templates.preview.post>[0]
            options?: Parameters<typeof client.v1.templates.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1GuidesGuideKeyActivateKey() {
  return ['v1', '/v1/guides/{guide_key}/activate', 'PUT'] as const
}

export function usePutV1GuidesGuideKeyActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GuidesGuideKeyActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.guides(params).activate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1AudiencesAudienceKeyDiscardKey() {
  return ['v1', '/v1/audiences/{audience_key}/discard', 'PUT'] as const
}

export function usePutV1AudiencesAudienceKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AudiencesAudienceKeyDiscardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audiences(params).discard.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1CommitsPromoteKey() {
  return ['v1', '/v1/commits/promote', 'PUT'] as const
}

export function usePutV1CommitsPromote<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.promote.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commits.promote.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.commits.promote.put>[0]
      options: Parameters<typeof client.v1.commits.promote.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CommitsPromoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commits.promote.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.commits.promote.put>[0]
        options: Parameters<typeof client.v1.commits.promote.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.commits.promote.put>[0]
            options: Parameters<typeof client.v1.commits.promote.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commits.promote.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyRunKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/run', 'PUT'] as const
}

export function usePutV1WarehouseSyncsWarehouseSyncKeyRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WarehouseSyncsWarehouseSyncKeyRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .warehouse_syncs(params)
          .run.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1GuidesKey(options?: Parameters<typeof client.v1.guides.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/guides', keyArgs] as const
}

export function useGetV1Guides<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.guides.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.guides.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GuidesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.guides.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Guides<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.guides.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.guides.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GuidesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.guides.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1HeadlessAccountsKey() {
  return ['v1', '/v1/headless_accounts', 'POST'] as const
}

export function usePostV1HeadlessAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.headless_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.headless_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.headless_accounts.post>[0]
      options?: Parameters<typeof client.v1.headless_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HeadlessAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.headless_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.headless_accounts.post>[0]
        options?: Parameters<typeof client.v1.headless_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.headless_accounts.post>[0]
            options?: Parameters<typeof client.v1.headless_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.headless_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudiencesKey(options?: Parameters<typeof client.v1.audiences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audiences', keyArgs] as const
}

export function useGetV1Audiences<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audiences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Audiences<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audiences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1HeadlessAccountsChallengeKey() {
  return ['v1', '/v1/headless_accounts/challenge', 'POST'] as const
}

export function usePostV1HeadlessAccountsChallenge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.headless_accounts.challenge.post>[0]
      options?: Parameters<typeof client.v1.headless_accounts.challenge.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HeadlessAccountsChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.headless_accounts.challenge.post>[0]
        options?: Parameters<typeof client.v1.headless_accounts.challenge.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.headless_accounts.challenge.post>[0]
            options?: Parameters<typeof client.v1.headless_accounts.challenge.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.headless_accounts.challenge.post(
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

export function getPutV1ReusableRequestsReusableRequestKeyDiscardKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}/discard', 'PUT'] as const
}

export function usePutV1ReusableRequestsReusableRequestKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ReusableRequestsReusableRequestKeyDiscardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.reusable_requests>['discard']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .reusable_requests(params)
          .discard.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TranslationsKey(
  options?: Parameters<typeof client.v1.translations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/translations', keyArgs] as const
}

export function useGetV1Translations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.translations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.translations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TranslationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Translations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.translations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.translations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TranslationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TranslationsLocaleCodeKey(
  params: Parameters<typeof client.v1.translations>[0],
  options?: Parameters<ReturnType<typeof client.v1.translations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/translations/{locale_code}', params, keyArgs] as const
}

export function useGetV1TranslationsLocaleCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.translations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.translations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TranslationsLocaleCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.translations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TranslationsLocaleCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.translations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.translations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TranslationsLocaleCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.translations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TranslationsLocaleCodeKey() {
  return ['v1', '/v1/translations/{locale_code}', 'PUT'] as const
}

export function usePutV1TranslationsLocaleCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.translations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.translations>['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.translations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TranslationsLocaleCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.translations>['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.translations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.translations>['put']>[0]
            options: Parameters<ReturnType<typeof client.v1.translations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.translations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BroadcastsBroadcastKeyUnarchiveKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/unarchive', 'PUT'] as const
}

export function usePutV1BroadcastsBroadcastKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BroadcastsBroadcastKeyUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .broadcasts(params)
          .unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1GoalsGoalKeyValidateKey() {
  return ['v1', '/v1/goals/{goal_key}/validate', 'PUT'] as const
}

export function usePutV1GoalsGoalKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GoalsGoalKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.goals(params).validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1TagsNameKey() {
  return ['v1', '/v1/tags/{name}', 'PUT'] as const
}

export function usePutV1TagsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TagsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TagsNameKey() {
  return ['v1', '/v1/tags/{name}', 'DELETE'] as const
}

export function useDeleteV1TagsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TagsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesKeyRehearseKey() {
  return ['v1', '/v1/sources/{key}/rehearse', 'POST'] as const
}

export function usePostV1SourcesKeyRehearse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesKeyRehearseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources(params).rehearse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SchemasKey(options?: Parameters<typeof client.v1.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/schemas', keyArgs] as const
}

export function useGetV1Schemas<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schemas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.schemas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SchemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Schemas<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schemas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.schemas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SchemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ChannelGroupsKey(
  options?: Parameters<typeof client.v1.channel_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/channel_groups', keyArgs] as const
}

export function useGetV1ChannelGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channel_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.channel_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.channel_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.channel_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChannelGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channel_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.channel_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.channel_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.channel_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PartialsPartialKeyKey(
  params: Parameters<typeof client.v1.partials>[0],
  options?: Parameters<ReturnType<typeof client.v1.partials>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/partials/{partial_key}', params, keyArgs] as const
}

export function useGetV1PartialsPartialKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.partials>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PartialsPartialKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.partials(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PartialsPartialKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.partials>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PartialsPartialKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.partials(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PartialsPartialKeyKey() {
  return ['v1', '/v1/partials/{partial_key}', 'PUT'] as const
}

export function usePutV1PartialsPartialKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.partials>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PartialsPartialKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.partials>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.partials>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.partials(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PartialsPartialKeyKey() {
  return ['v1', '/v1/partials/{partial_key}', 'DELETE'] as const
}

export function useDeleteV1PartialsPartialKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PartialsPartialKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.partials(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1VariablesKey(options?: Parameters<typeof client.v1.variables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/variables', keyArgs] as const
}

export function useGetV1Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1GuidesGuideKeyKey(
  params: Parameters<typeof client.v1.guides>[0],
  options?: Parameters<ReturnType<typeof client.v1.guides>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/guides/{guide_key}', params, keyArgs] as const
}

export function useGetV1GuidesGuideKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.guides>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GuidesGuideKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.guides(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GuidesGuideKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.guides>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GuidesGuideKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.guides(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1GuidesGuideKeyKey() {
  return ['v1', '/v1/guides/{guide_key}', 'PUT'] as const
}

export function usePutV1GuidesGuideKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.guides>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GuidesGuideKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.guides>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.guides>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.guides(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1GuidesGuideKeyKey() {
  return ['v1', '/v1/guides/{guide_key}', 'DELETE'] as const
}

export function useDeleteV1GuidesGuideKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1GuidesGuideKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.guides(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SourcesKeyKey(
  params: Parameters<typeof client.v1.sources>[0],
  options?: Parameters<ReturnType<typeof client.v1.sources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}', params, keyArgs] as const
}

export function useGetV1SourcesKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourcesKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SourcesKeyKey() {
  return ['v1', '/v1/sources/{key}', 'PUT'] as const
}

export function usePutV1SourcesKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SourcesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SourcesKeyKey() {
  return ['v1', '/v1/sources/{key}', 'DELETE'] as const
}

export function useDeleteV1SourcesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SourcesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ReusableRequestsReusableRequestKeyValidateKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}/validate', 'PUT'] as const
}

export function usePutV1ReusableRequestsReusableRequestKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ReusableRequestsReusableRequestKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.reusable_requests>['validate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .reusable_requests(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1CommitsIdPromoteKey() {
  return ['v1', '/v1/commits/{id}/promote', 'PUT'] as const
}

export function usePutV1CommitsIdPromote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CommitsIdPromoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commits(params).promote.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HeadlessAccountsStatusKey() {
  return ['v1', '/v1/headless_accounts/status'] as const
}

export function useGetV1HeadlessAccountsStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.headless_accounts.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HeadlessAccountsStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.headless_accounts.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HeadlessAccountsStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.headless_accounts.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HeadlessAccountsStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.headless_accounts.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MessageTypesMessageTypeKeyValidateKey() {
  return ['v1', '/v1/message_types/{message_type_key}/validate', 'PUT'] as const
}

export function usePutV1MessageTypesMessageTypeKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.message_types>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MessageTypesMessageTypeKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .message_types(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowKeyUnarchiveKey() {
  return ['v1', '/v1/workflows/{workflow_key}/unarchive', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowKeyUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ChannelsKey(options?: Parameters<typeof client.v1.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/channels', keyArgs] as const
}

export function useGetV1Channels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Channels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EnvironmentsEnvironmentSlugKey(
  params: Parameters<typeof client.v1.environments>[0],
) {
  return ['v1', '/v1/environments/{environment_slug}', params] as const
}

export function useGetV1EnvironmentsEnvironmentSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnvironmentsEnvironmentSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EnvironmentsEnvironmentSlugKey() {
  return ['v1', '/v1/environments/{environment_slug}', 'PUT'] as const
}

export function usePutV1EnvironmentsEnvironmentSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EnvironmentsEnvironmentSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EnvironmentsEnvironmentSlugKey() {
  return ['v1', '/v1/environments/{environment_slug}', 'DELETE'] as const
}

export function useDeleteV1EnvironmentsEnvironmentSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EnvironmentsEnvironmentSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PartialsKey(options?: Parameters<typeof client.v1.partials.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/partials', keyArgs] as const
}

export function useGetV1Partials<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.partials.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.partials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PartialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.partials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Partials<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.partials.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.partials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PartialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.partials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ChannelProvidersProviderIdKey(
  params: Parameters<typeof client.v1.channel_providers>[0],
) {
  return ['v1', '/v1/channel_providers/{provider_id}', params] as const
}

export function useGetV1ChannelProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channel_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.channel_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelProvidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChannelProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channel_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.channel_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelProvidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WarehouseSyncsWarehouseSyncKeySettingsKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/settings', 'PUT'] as const
}

export function usePutV1WarehouseSyncsWarehouseSyncKeySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WarehouseSyncsWarehouseSyncKeySettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .warehouse_syncs(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MessageTypesMessageTypeKeyKey(
  params: Parameters<typeof client.v1.message_types>[0],
  options?: Parameters<ReturnType<typeof client.v1.message_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/message_types/{message_type_key}', params, keyArgs] as const
}

export function useGetV1MessageTypesMessageTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.message_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.message_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessageTypesMessageTypeKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.message_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MessageTypesMessageTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.message_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.message_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MessageTypesMessageTypeKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.message_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MessageTypesMessageTypeKeyKey() {
  return ['v1', '/v1/message_types/{message_type_key}', 'PUT'] as const
}

export function usePutV1MessageTypesMessageTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.message_types>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.message_types>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.message_types>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MessageTypesMessageTypeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.message_types>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.message_types>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.message_types>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.message_types>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.message_types(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MembersIdKey(params: Parameters<typeof client.v1.members>[0]) {
  return ['v1', '/v1/members/{id}', params] as const
}

export function useGetV1MembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.members>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1MembersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.members(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.members>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.members>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1MembersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.members(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1MembersIdKey() {
  return ['v1', '/v1/members/{id}', 'DELETE'] as const
}

export function useDeleteV1MembersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.members>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.members>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.members>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MembersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.members>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.members>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.members>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.members>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.members(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudiencesAudienceKeyKey(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: Parameters<ReturnType<typeof client.v1.audiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audiences/{audience_key}', params, keyArgs] as const
}

export function useGetV1AudiencesAudienceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudiencesAudienceKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audiences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudiencesAudienceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudiencesAudienceKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audiences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AudiencesAudienceKeyKey() {
  return ['v1', '/v1/audiences/{audience_key}', 'PUT'] as const
}

export function usePutV1AudiencesAudienceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AudiencesAudienceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audiences>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audiences(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AudiencesAudienceKeyKey() {
  return ['v1', '/v1/audiences/{audience_key}', 'DELETE'] as const
}

export function useDeleteV1AudiencesAudienceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AudiencesAudienceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audiences(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WebhooksKey(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function useGetV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WebhooksKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.webhooks.post>[0]
        options?: Parameters<typeof client.v1.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.webhooks.post>[0]
            options?: Parameters<typeof client.v1.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PartialsPartialKeyDiscardKey() {
  return ['v1', '/v1/partials/{partial_key}/discard', 'PUT'] as const
}

export function usePutV1PartialsPartialKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PartialsPartialKeyDiscardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.partials(params).discard.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PreferenceCenterKey(
  options?: Parameters<typeof client.v1.preference_center.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preference_center', keyArgs] as const
}

export function useGetV1PreferenceCenter<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_center.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.preference_center.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.preference_center.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreferenceCenterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.preference_center.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preference_center.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PreferenceCenter<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_center.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.preference_center.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.preference_center.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreferenceCenterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.preference_center.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preference_center.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PreferenceCenterKey() {
  return ['v1', '/v1/preference_center', 'PUT'] as const
}

export function usePutV1PreferenceCenter<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_center.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.preference_center.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.preference_center.put>[0]
      options?: Parameters<typeof client.v1.preference_center.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PreferenceCenterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.preference_center.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.preference_center.put>[0]
        options?: Parameters<typeof client.v1.preference_center.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.preference_center.put>[0]
            options?: Parameters<typeof client.v1.preference_center.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.preference_center.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1CommitsIdRevertKey() {
  return ['v1', '/v1/commits/{id}/revert', 'PUT'] as const
}

export function usePutV1CommitsIdRevert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CommitsIdRevertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commits(params).revert.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CommitsKey(options?: Parameters<typeof client.v1.commits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/commits', keyArgs] as const
}

export function useGetV1Commits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.commits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CommitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Commits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.commits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CommitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1CommitsKey() {
  return ['v1', '/v1/commits', 'PUT'] as const
}

export function usePutV1Commits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commits.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.commits.put>[0]
      options?: Parameters<typeof client.v1.commits.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commits.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.commits.put>[0]
        options?: Parameters<typeof client.v1.commits.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.commits.put>[0]
            options?: Parameters<typeof client.v1.commits.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commits.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HeadlessAccountsClaimKey() {
  return ['v1', '/v1/headless_accounts/claim', 'POST'] as const
}

export function usePostV1HeadlessAccountsClaim<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.headless_accounts.claim.post>[0]
      options?: Parameters<typeof client.v1.headless_accounts.claim.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HeadlessAccountsClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.headless_accounts.claim.post>[0]
        options?: Parameters<typeof client.v1.headless_accounts.claim.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.headless_accounts.claim.post>[0]
            options?: Parameters<typeof client.v1.headless_accounts.claim.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.headless_accounts.claim.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WarehousesWarehouseKeyKey(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouses/{warehouse_key}', params, keyArgs] as const
}

export function useGetV1WarehousesWarehouseKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehousesWarehouseKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WarehousesWarehouseKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehousesWarehouseKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BillingSummaryKey() {
  return ['v1', '/v1/billing/summary'] as const
}

export function useGetV1BillingSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1BillingSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.billing.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1BillingSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.billing.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WarehouseSyncsKey(
  options?: Parameters<typeof client.v1.warehouse_syncs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouse_syncs', keyArgs] as const
}

export function useGetV1WarehouseSyncs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.warehouse_syncs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehouseSyncsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouse_syncs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WarehouseSyncs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.warehouse_syncs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehouseSyncsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouse_syncs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SchemasItemTypeKey(
  params: Parameters<typeof client.v1.schemas>[0],
  options?: Parameters<ReturnType<typeof client.v1.schemas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/schemas/{item_type}', params, keyArgs] as const
}

export function useGetV1SchemasItemType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.schemas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.schemas>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SchemasItemTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.schemas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SchemasItemType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.schemas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.schemas>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SchemasItemTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.schemas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SchemasItemTypeKey() {
  return ['v1', '/v1/schemas/{item_type}', 'PUT'] as const
}

export function usePutV1SchemasItemType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.schemas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.schemas>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.schemas>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SchemasItemTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.schemas>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.schemas>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.schemas>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.schemas>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.schemas(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BroadcastsBroadcastKeyCancelKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/cancel', 'PUT'] as const
}

export function usePutV1BroadcastsBroadcastKeyCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BroadcastsBroadcastKeyCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.broadcasts(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ReusableRequestsKey(
  options?: Parameters<typeof client.v1.reusable_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reusable_requests', keyArgs] as const
}

export function useGetV1ReusableRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.reusable_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReusableRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reusable_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReusableRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.reusable_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReusableRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reusable_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EnvironmentsEnvironmentSlugDefaultsKey(
  params: Parameters<typeof client.v1.environments>[0],
) {
  return ['v1', '/v1/environments/{environment_slug}/defaults', params] as const
}

export function useGetV1EnvironmentsEnvironmentSlugDefaults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentSlugDefaultsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments(params).defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnvironmentsEnvironmentSlugDefaults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentsEnvironmentSlugDefaultsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environments(params).defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EnvironmentsEnvironmentSlugDefaultsKey() {
  return ['v1', '/v1/environments/{environment_slug}/defaults', 'PUT'] as const
}

export function usePutV1EnvironmentsEnvironmentSlugDefaults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EnvironmentsEnvironmentSlugDefaultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .environments(params)
          .defaults.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BranchesKey(options?: Parameters<typeof client.v1.branches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/branches', keyArgs] as const
}

export function useGetV1Branches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.branches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.branches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BranchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Branches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.branches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.branches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BranchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PartialsPartialKeyUnarchiveKey() {
  return ['v1', '/v1/partials/{partial_key}/unarchive', 'PUT'] as const
}

export function usePutV1PartialsPartialKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.partials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PartialsPartialKeyUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .partials(params)
          .unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ReusableRequestsReusableRequestKeyKey(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reusable_requests/{reusable_request_key}', params, keyArgs] as const
}

export function useGetV1ReusableRequestsReusableRequestKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReusableRequestsReusableRequestKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reusable_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReusableRequestsReusableRequestKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReusableRequestsReusableRequestKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reusable_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ReusableRequestsReusableRequestKeyKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}', 'PUT'] as const
}

export function usePutV1ReusableRequestsReusableRequestKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ReusableRequestsReusableRequestKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.reusable_requests(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ReusableRequestsReusableRequestKeyKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}', 'DELETE'] as const
}

export function useDeleteV1ReusableRequestsReusableRequestKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ReusableRequestsReusableRequestKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .reusable_requests(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PreferenceCategoriesKey() {
  return ['v1', '/v1/preference_categories'] as const
}

export function useGetV1PreferenceCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.preference_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreferenceCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preference_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PreferenceCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.preference_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreferenceCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preference_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AuditLogsKey(options?: Parameters<typeof client.v1.audit_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audit_logs', keyArgs] as const
}

export function useGetV1AuditLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audit_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audit_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AuditLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audit_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AuditLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audit_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audit_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AuditLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audit_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailLayoutsEmailLayoutKeyKey(
  params: Parameters<typeof client.v1.email_layouts>[0],
  options?: Parameters<ReturnType<typeof client.v1.email_layouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email_layouts/{email_layout_key}', params, keyArgs] as const
}

export function useGetV1EmailLayoutsEmailLayoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email_layouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.email_layouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailLayoutsEmailLayoutKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email_layouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailLayoutsEmailLayoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email_layouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.email_layouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailLayoutsEmailLayoutKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email_layouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EmailLayoutsEmailLayoutKeyKey() {
  return ['v1', '/v1/email_layouts/{email_layout_key}', 'PUT'] as const
}

export function usePutV1EmailLayoutsEmailLayoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email_layouts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailLayoutsEmailLayoutKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email_layouts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyKey() {
  return ['v1', '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}', 'PUT'] as const
}

export function usePutV1GoalsGoalKeyAttachmentsResourceTypeResourceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  params2: Parameters<ReturnType<typeof client.v1.goals>['attachments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .goals(params)
          .attachments(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyKey() {
  return [
    'v1',
    '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}',
    'DELETE',
  ] as const
}

export function useDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  params2: Parameters<ReturnType<typeof client.v1.goals>['attachments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .goals(params)
          .attachments(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BroadcastsBroadcastKeyRunKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/run', 'PUT'] as const
}

export function usePutV1BroadcastsBroadcastKeyRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BroadcastsBroadcastKeyRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.broadcasts(params).run.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PartialsPreviewKey() {
  return ['v1', '/v1/partials/preview', 'POST'] as const
}

export function usePostV1PartialsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.partials.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.partials.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.partials.preview.post>[0]
      options?: Parameters<typeof client.v1.partials.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PartialsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.partials.preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.partials.preview.post>[0]
        options?: Parameters<typeof client.v1.partials.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.partials.preview.post>[0]
            options?: Parameters<typeof client.v1.partials.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.partials.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AssetsUploadsKey() {
  return ['v1', '/v1/assets/uploads', 'POST'] as const
}

export function usePostV1AssetsUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.uploads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.assets.uploads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.assets.uploads.post>[0]
      options?: Parameters<typeof client.v1.assets.uploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AssetsUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.assets.uploads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.assets.uploads.post>[0]
        options?: Parameters<typeof client.v1.assets.uploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.assets.uploads.post>[0]
            options?: Parameters<typeof client.v1.assets.uploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.assets.uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WarehousesKey(options?: Parameters<typeof client.v1.warehouses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouses', keyArgs] as const
}

export function useGetV1Warehouses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.warehouses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehousesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Warehouses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.warehouses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehousesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EmailLayoutsEmailLayoutKeyValidateKey() {
  return ['v1', '/v1/email_layouts/{email_layout_key}/validate', 'PUT'] as const
}

export function usePutV1EmailLayoutsEmailLayoutKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email_layouts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailLayoutsEmailLayoutKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .email_layouts(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ReusableRequestsReusableRequestKeyUnarchiveKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}/unarchive', 'PUT'] as const
}

export function usePutV1ReusableRequestsReusableRequestKeyUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reusable_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ReusableRequestsReusableRequestKeyUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .reusable_requests(params)
          .unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MembersKey(options?: Parameters<typeof client.v1.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/members', keyArgs] as const
}

export function useGetV1Members<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.members.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Members<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.members.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateKey() {
  return ['v1', '/v1/workflows/{workflow_key}/steps/{step_ref}/preview_template', 'POST'] as const
}

export function usePostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  params2: Parameters<ReturnType<typeof client.v1.workflows>['steps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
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
                ReturnType<typeof client.v1.workflows>['steps']
              >['preview_template']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.workflows>['steps']
              >['preview_template']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .steps(params2)
          .preview_template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1TranslationsLocaleCodeValidateKey() {
  return ['v1', '/v1/translations/{locale_code}/validate', 'PUT'] as const
}

export function usePutV1TranslationsLocaleCodeValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.translations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TranslationsLocaleCodeValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .translations(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WarehouseSyncsWarehouseSyncKeyRunsKey(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/runs', params, keyArgs] as const
}

export function useGetV1WarehouseSyncsWarehouseSyncKeyRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehouseSyncsWarehouseSyncKeyRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouse_syncs(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WarehouseSyncsWarehouseSyncKeyRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehouseSyncsWarehouseSyncKeyRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouse_syncs(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PreferenceCategoriesNameKey() {
  return ['v1', '/v1/preference_categories/{name}', 'PUT'] as const
}

export function usePutV1PreferenceCategoriesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preference_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PreferenceCategoriesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .preference_categories(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PreferenceCategoriesNameKey() {
  return ['v1', '/v1/preference_categories/{name}', 'DELETE'] as const
}

export function useDeleteV1PreferenceCategoriesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preference_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PreferenceCategoriesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .preference_categories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BranchesBranchSlugRebaseKey() {
  return ['v1', '/v1/branches/{branch_slug}/rebase', 'PUT'] as const
}

export function usePutV1BranchesBranchSlugRebase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.branches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BranchesBranchSlugRebaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.branches(params).rebase.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BroadcastsKey(options?: Parameters<typeof client.v1.broadcasts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/broadcasts', keyArgs] as const
}

export function useGetV1Broadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.broadcasts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.broadcasts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BroadcastsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.broadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Broadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.broadcasts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.broadcasts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BroadcastsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.broadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsKey(options?: Parameters<typeof client.v1.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows', keyArgs] as const
}

export function useGetV1Workflows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Workflows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowKeyDiscardKey() {
  return ['v1', '/v1/workflows/{workflow_key}/discard', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowKeyDiscardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).discard.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1GuidesGuideKeyValidateKey() {
  return ['v1', '/v1/guides/{guide_key}/validate', 'PUT'] as const
}

export function usePutV1GuidesGuideKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GuidesGuideKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.guides(params).validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowKeyRunKey() {
  return ['v1', '/v1/workflows/{workflow_key}/run', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowKeyRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowKeyRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).run.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BroadcastsBroadcastKeySendKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/send', 'PUT'] as const
}

export function usePutV1BroadcastsBroadcastKeySend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BroadcastsBroadcastKeySendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.broadcasts(params).send.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1GuidesGuideKeyDiscardKey() {
  return ['v1', '/v1/guides/{guide_key}/discard', 'PUT'] as const
}

export function usePutV1GuidesGuideKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GuidesGuideKeyDiscardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.guides(params).discard.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BroadcastsBroadcastKeyValidateKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/validate', 'PUT'] as const
}

export function usePutV1BroadcastsBroadcastKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.broadcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BroadcastsBroadcastKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .broadcasts(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1GuidesGuideKeyUnarchiveKey() {
  return ['v1', '/v1/guides/{guide_key}/unarchive', 'PUT'] as const
}

export function usePutV1GuidesGuideKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.guides>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GuidesGuideKeyUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.guides(params).unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1SchemasItemTypeValidateKey() {
  return ['v1', '/v1/schemas/{item_type}/validate', 'PUT'] as const
}

export function usePutV1SchemasItemTypeValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.schemas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SchemasItemTypeValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.schemas(params).validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ChannelGroupsChannelGroupKeyKey(
  params: Parameters<typeof client.v1.channel_groups>[0],
) {
  return ['v1', '/v1/channel_groups/{channel_group_key}', params] as const
}

export function useGetV1ChannelGroupsChannelGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channel_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.channel_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelGroupsChannelGroupKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChannelGroupsChannelGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channel_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.channel_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelGroupsChannelGroupKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channel_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ChannelGroupsChannelGroupKeyKey() {
  return ['v1', '/v1/channel_groups/{channel_group_key}', 'PUT'] as const
}

export function usePutV1ChannelGroupsChannelGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channel_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ChannelGroupsChannelGroupKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.channel_groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ChannelGroupsChannelGroupKeyKey() {
  return ['v1', '/v1/channel_groups/{channel_group_key}', 'DELETE'] as const
}

export function useDeleteV1ChannelGroupsChannelGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channel_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ChannelGroupsChannelGroupKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.channel_groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SourcesKeyEventsKey(
  params: Parameters<typeof client.v1.sources>[0],
  options?: Parameters<ReturnType<typeof client.v1.sources>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}/events', params, keyArgs] as const
}

export function useGetV1SourcesKeyEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourcesKeyEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyValidateKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/validate', 'PUT'] as const
}

export function usePutV1WarehouseSyncsWarehouseSyncKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WarehouseSyncsWarehouseSyncKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .warehouse_syncs(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SourceProvidersKey() {
  return ['v1', '/v1/source_providers'] as const
}

export function useGetV1SourceProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.source_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.source_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1SourceProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.source_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.source_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourceProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.source_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.source_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1SourceProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.source_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.source_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AudiencesAudienceKeyValidateKey() {
  return ['v1', '/v1/audiences/{audience_key}/validate', 'PUT'] as const
}

export function usePutV1AudiencesAudienceKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AudiencesAudienceKeyValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .audiences(params)
          .validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TagsKey() {
  return ['v1', '/v1/tags'] as const
}

export function useGetV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PreferenceCenterResetKey() {
  return ['v1', '/v1/preference_center/reset', 'PUT'] as const
}

export function usePutV1PreferenceCenterReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.preference_center.reset.put>[0]
      options?: Parameters<typeof client.v1.preference_center.reset.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PreferenceCenterResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.preference_center.reset.put>[0]
        options?: Parameters<typeof client.v1.preference_center.reset.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.preference_center.reset.put>[0]
            options?: Parameters<typeof client.v1.preference_center.reset.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.preference_center.reset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApiKeysExchangeKey() {
  return ['v1', '/v1/api_keys/exchange', 'POST'] as const
}

export function usePostV1ApiKeysExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.api_keys.exchange.post>[0]
      options?: Parameters<typeof client.v1.api_keys.exchange.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApiKeysExchangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.api_keys.exchange.post>[0]
        options?: Parameters<typeof client.v1.api_keys.exchange.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.api_keys.exchange.post>[0]
            options?: Parameters<typeof client.v1.api_keys.exchange.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.api_keys.exchange.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WebhooksIdKey(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks/{id}', params, keyArgs] as const
}

export function useGetV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WebhooksIdKey() {
  return ['v1', '/v1/webhooks/{id}', 'PUT'] as const
}

export function usePutV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1WebhooksIdKey() {
  return ['v1', '/v1/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WarehouseSyncsWarehouseSyncKeyKey(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}', params, keyArgs] as const
}

export function useGetV1WarehouseSyncsWarehouseSyncKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehouseSyncsWarehouseSyncKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouse_syncs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WarehouseSyncsWarehouseSyncKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehouseSyncsWarehouseSyncKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouse_syncs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}', 'PUT'] as const
}

export function usePutV1WarehouseSyncsWarehouseSyncKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouse_syncs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WarehouseSyncsWarehouseSyncKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.warehouse_syncs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GoalsGoalKeyCloneKey() {
  return ['v1', '/v1/goals/{goal_key}/clone', 'POST'] as const
}

export function usePostV1GoalsGoalKeyClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GoalsGoalKeyCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.goals(params).clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowKeyActivateKey() {
  return ['v1', '/v1/workflows/{workflow_key}/activate', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowKeyActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowKeyActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .activate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ChannelsChannelKeyKey(params: Parameters<typeof client.v1.channels>[0]) {
  return ['v1', '/v1/channels/{channel_key}', params] as const
}

export function useGetV1ChannelsChannelKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelsChannelKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChannelsChannelKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChannelsChannelKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailLayoutsKey(
  options?: Parameters<typeof client.v1.email_layouts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email_layouts', keyArgs] as const
}

export function useGetV1EmailLayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email_layouts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.email_layouts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailLayoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email_layouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailLayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email_layouts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.email_layouts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailLayoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email_layouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SourceProvidersKeyKey(
  params: Parameters<typeof client.v1.source_providers>[0],
  options?: Parameters<ReturnType<typeof client.v1.source_providers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/source_providers/{key}', params, keyArgs] as const
}

export function useGetV1SourceProvidersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.source_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourceProvidersKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.source_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourceProvidersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.source_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.source_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourceProvidersKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.source_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BranchesBranchSlugKey(
  params: Parameters<typeof client.v1.branches>[0],
  options?: Parameters<ReturnType<typeof client.v1.branches>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/branches/{branch_slug}', params, keyArgs] as const
}

export function useGetV1BranchesBranchSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.branches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.branches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BranchesBranchSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.branches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BranchesBranchSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.branches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.branches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BranchesBranchSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.branches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BranchesBranchSlugKey() {
  return ['v1', '/v1/branches/{branch_slug}', 'POST'] as const
}

export function usePostV1BranchesBranchSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.branches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.branches>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.branches>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BranchesBranchSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.branches>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.branches>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.branches>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.branches>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.branches(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BranchesBranchSlugKey() {
  return ['v1', '/v1/branches/{branch_slug}', 'DELETE'] as const
}

export function useDeleteV1BranchesBranchSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.branches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BranchesBranchSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.branches(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SourcesKeyLogsKey(
  params: Parameters<typeof client.v1.sources>[0],
  options?: Parameters<ReturnType<typeof client.v1.sources>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}/logs', params, keyArgs] as const
}

export function useGetV1SourcesKeyLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourcesKeyLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesKeyLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1GoalsGoalKeyAttachmentsKey(
  params: Parameters<typeof client.v1.goals>[0],
  options?: Parameters<ReturnType<typeof client.v1.goals>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/goals/{goal_key}/attachments', params, keyArgs] as const
}

export function useGetV1GoalsGoalKeyAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.goals>['attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GoalsGoalKeyAttachmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.goals(params).attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GoalsGoalKeyAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.goals>['attachments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GoalsGoalKeyAttachmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.goals(params).attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
