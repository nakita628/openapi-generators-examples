import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getXCodeSamplesQueryKey() {
  return ['x-code-samples', '/x-code-samples'] as const
}

export function getXCodeSamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['x-code-samples']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getXCodeSamplesQueryKey>
  >({
    queryKey: getXCodeSamplesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['x-code-samples'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createXCodeSamples<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-code-samples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getXCodeSamplesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['x-code-samples']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getXCodeSamplesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostXCodeSamplesMutationKey() {
  return ['x-code-samples', '/x-code-samples', 'POST'] as const
}

export function getPostXCodeSamplesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['x-code-samples']['post']>[0]
      options?: Parameters<(typeof client)['x-code-samples']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXCodeSamplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-code-samples'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXCodeSamples<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-code-samples']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['x-code-samples']['post']>[0]
            options?: Parameters<(typeof client)['x-code-samples']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXCodeSamplesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXHeadersMutationKey() {
  return ['x-headers', '/x-headers', 'POST'] as const
}

export function getPostXHeadersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-headers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['x-headers']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-headers']['post']>[0]
      options?: Parameters<(typeof client)['x-headers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-headers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXHeaders<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-headers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-headers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-headers']['post']>[0]
            options?: Parameters<(typeof client)['x-headers']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXHeadersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchXHeadersMutationKey() {
  return ['x-headers', '/x-headers', 'PATCH'] as const
}

export function getPatchXHeadersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-headers']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['x-headers']['patch']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-headers']['patch']>[0]
      options?: Parameters<(typeof client)['x-headers']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchXHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-headers'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchXHeaders<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-headers']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-headers']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-headers']['patch']>[0]
            options?: Parameters<(typeof client)['x-headers']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchXHeadersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXExplorerEnabledMutationKey() {
  return ['x-explorer-enabled', '/x-explorer-enabled', 'POST'] as const
}

export function getPostXExplorerEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['x-explorer-enabled']['post']>[0]
      options?: Parameters<(typeof client)['x-explorer-enabled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXExplorerEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-explorer-enabled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXExplorerEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-explorer-enabled']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['x-explorer-enabled']['post']>[0]
            options?: Parameters<(typeof client)['x-explorer-enabled']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXExplorerEnabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchXExplorerEnabledMutationKey() {
  return ['x-explorer-enabled', '/x-explorer-enabled', 'PATCH'] as const
}

export function getPatchXExplorerEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['x-explorer-enabled']['patch']>[0]
      options?: Parameters<(typeof client)['x-explorer-enabled']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchXExplorerEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-explorer-enabled'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchXExplorerEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-explorer-enabled']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['x-explorer-enabled']['patch']>[0]
            options?: Parameters<(typeof client)['x-explorer-enabled']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchXExplorerEnabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getXSamplesLanguagesQueryKey() {
  return ['x-samples-languages', '/x-samples-languages'] as const
}

export function getXSamplesLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['x-samples-languages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getXSamplesLanguagesQueryKey>
  >({
    queryKey: getXSamplesLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['x-samples-languages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createXSamplesLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-samples-languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getXSamplesLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['x-samples-languages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getXSamplesLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostXSamplesLanguagesMutationKey() {
  return ['x-samples-languages', '/x-samples-languages', 'POST'] as const
}

export function getPostXSamplesLanguagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-samples-languages']['post']>[0]
      options?: Parameters<(typeof client)['x-samples-languages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXSamplesLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-samples-languages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXSamplesLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-samples-languages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-samples-languages']['post']>[0]
            options?: Parameters<(typeof client)['x-samples-languages']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXSamplesLanguagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXProxyEnabledMutationKey() {
  return ['x-proxy-enabled', '/x-proxy-enabled', 'POST'] as const
}

export function getPostXProxyEnabledMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-proxy-enabled']['post']>[0]
      options?: Parameters<(typeof client)['x-proxy-enabled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXProxyEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-proxy-enabled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXProxyEnabled<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-proxy-enabled']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-proxy-enabled']['post']>[0]
            options?: Parameters<(typeof client)['x-proxy-enabled']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXProxyEnabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchXProxyEnabledMutationKey() {
  return ['x-proxy-enabled', '/x-proxy-enabled', 'PATCH'] as const
}

export function getPatchXProxyEnabledMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[0]
      options?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchXProxyEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-proxy-enabled'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchXProxyEnabled<
  TError = Exclude<Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-proxy-enabled']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[0]
            options?: Parameters<(typeof client)['x-proxy-enabled']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchXProxyEnabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXMetricsEnabledMutationKey() {
  return ['x-metrics-enabled', '/x-metrics-enabled', 'POST'] as const
}

export function getPostXMetricsEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-metrics-enabled']['post']>[0]
      options?: Parameters<(typeof client)['x-metrics-enabled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXMetricsEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-metrics-enabled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXMetricsEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-metrics-enabled']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-metrics-enabled']['post']>[0]
            options?: Parameters<(typeof client)['x-metrics-enabled']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXMetricsEnabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchXMetricsEnabledMutationKey() {
  return ['x-metrics-enabled', '/x-metrics-enabled', 'PATCH'] as const
}

export function getPatchXMetricsEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[0]
      options?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchXMetricsEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['x-metrics-enabled'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchXMetricsEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['x-metrics-enabled']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[0]
            options?: Parameters<(typeof client)['x-metrics-enabled']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchXMetricsEnabledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
