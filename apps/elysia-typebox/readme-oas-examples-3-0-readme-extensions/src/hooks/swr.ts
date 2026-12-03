import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXCodeSamplesKey() {
  return ['x-code-samples'] as const
}

export function getXExplorerEnabledKey() {
  return ['x-explorer-enabled'] as const
}

export function getXHeadersKey() {
  return ['x-headers'] as const
}

export function getXMetricsEnabledKey() {
  return ['x-metrics-enabled'] as const
}

export function getXProxyEnabledKey() {
  return ['x-proxy-enabled'] as const
}

export function getXSamplesLanguagesKey() {
  return ['x-samples-languages'] as const
}

export function getGetXCodeSamplesKey() {
  return ['x-code-samples', '/x-code-samples'] as const
}

export function useGetXCodeSamples<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['x-code-samples']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetXCodeSamplesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['x-code-samples'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetXCodeSamples<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['x-code-samples']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetXCodeSamplesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['x-code-samples'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostXCodeSamplesKey() {
  return ['x-code-samples', '/x-code-samples', 'POST'] as const
}

export function usePostXCodeSamples<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['x-code-samples']['post']>[0]
      options?: Parameters<(typeof client)['x-code-samples']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXCodeSamplesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['x-code-samples']['post']>[0]
        options?: Parameters<(typeof client)['x-code-samples']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['x-code-samples']['post']>[0]
            options?: Parameters<(typeof client)['x-code-samples']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-code-samples'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXHeadersKey() {
  return ['x-headers', '/x-headers', 'POST'] as const
}

export function usePostXHeaders<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-headers']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['x-headers']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-headers']['post']>[0]
      options?: Parameters<(typeof client)['x-headers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXHeadersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['x-headers']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-headers']['post']>[0]
        options?: Parameters<(typeof client)['x-headers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-headers']['post']>[0]
            options?: Parameters<(typeof client)['x-headers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-headers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchXHeadersKey() {
  return ['x-headers', '/x-headers', 'PATCH'] as const
}

export function usePatchXHeaders<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-headers']['patch']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['x-headers']['patch']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-headers']['patch']>[0]
      options?: Parameters<(typeof client)['x-headers']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchXHeadersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['x-headers']['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-headers']['patch']>[0]
        options?: Parameters<(typeof client)['x-headers']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-headers']['patch']>[0]
            options?: Parameters<(typeof client)['x-headers']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-headers'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXExplorerEnabledKey() {
  return ['x-explorer-enabled', '/x-explorer-enabled', 'POST'] as const
}

export function usePostXExplorerEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['x-explorer-enabled']['post']>[0]
      options?: Parameters<(typeof client)['x-explorer-enabled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXExplorerEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['x-explorer-enabled']['post']>[0]
        options?: Parameters<(typeof client)['x-explorer-enabled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['x-explorer-enabled']['post']>[0]
            options?: Parameters<(typeof client)['x-explorer-enabled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-explorer-enabled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchXExplorerEnabledKey() {
  return ['x-explorer-enabled', '/x-explorer-enabled', 'PATCH'] as const
}

export function usePatchXExplorerEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['x-explorer-enabled']['patch']>[0]
      options?: Parameters<(typeof client)['x-explorer-enabled']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchXExplorerEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['x-explorer-enabled']['patch']>[0]
        options?: Parameters<(typeof client)['x-explorer-enabled']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['x-explorer-enabled']['patch']>[0]
            options?: Parameters<(typeof client)['x-explorer-enabled']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-explorer-enabled'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetXSamplesLanguagesKey() {
  return ['x-samples-languages', '/x-samples-languages'] as const
}

export function useGetXSamplesLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['x-samples-languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetXSamplesLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['x-samples-languages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetXSamplesLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['x-samples-languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetXSamplesLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['x-samples-languages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostXSamplesLanguagesKey() {
  return ['x-samples-languages', '/x-samples-languages', 'POST'] as const
}

export function usePostXSamplesLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-samples-languages']['post']>[0]
      options?: Parameters<(typeof client)['x-samples-languages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXSamplesLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-samples-languages']['post']>[0]
        options?: Parameters<(typeof client)['x-samples-languages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-samples-languages']['post']>[0]
            options?: Parameters<(typeof client)['x-samples-languages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-samples-languages'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXProxyEnabledKey() {
  return ['x-proxy-enabled', '/x-proxy-enabled', 'POST'] as const
}

export function usePostXProxyEnabled<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-proxy-enabled']['post']>[0]
      options?: Parameters<(typeof client)['x-proxy-enabled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXProxyEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-proxy-enabled']['post']>[0]
        options?: Parameters<(typeof client)['x-proxy-enabled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-proxy-enabled']['post']>[0]
            options?: Parameters<(typeof client)['x-proxy-enabled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-proxy-enabled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchXProxyEnabledKey() {
  return ['x-proxy-enabled', '/x-proxy-enabled', 'PATCH'] as const
}

export function usePatchXProxyEnabled<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[0]
      options?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchXProxyEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[0]
        options?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[0]
            options?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-proxy-enabled'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXMetricsEnabledKey() {
  return ['x-metrics-enabled', '/x-metrics-enabled', 'POST'] as const
}

export function usePostXMetricsEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-metrics-enabled']['post']>[0]
      options?: Parameters<(typeof client)['x-metrics-enabled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXMetricsEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-metrics-enabled']['post']>[0]
        options?: Parameters<(typeof client)['x-metrics-enabled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-metrics-enabled']['post']>[0]
            options?: Parameters<(typeof client)['x-metrics-enabled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-metrics-enabled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchXMetricsEnabledKey() {
  return ['x-metrics-enabled', '/x-metrics-enabled', 'PATCH'] as const
}

export function usePatchXMetricsEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[0]
      options?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchXMetricsEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[0]
        options?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[0]
            options?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['x-metrics-enabled'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
