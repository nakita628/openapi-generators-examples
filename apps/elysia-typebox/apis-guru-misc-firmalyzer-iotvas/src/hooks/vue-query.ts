import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDeviceKey() {
  return ['device'] as const
}

export function getFirmwareKey() {
  return ['firmware'] as const
}

export function getPostDeviceDetectMutationKey() {
  return ['device', '/device/detect', 'POST'] as const
}

export function getPostDeviceDetectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.device.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.device.detect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.device.detect.post>[0]
      options?: Parameters<typeof client.device.detect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDetectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device.detect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.device.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.device.detect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.device.detect.post>[0]
            options?: Parameters<typeof client.device.detect.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDetectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/accounts', toValue(params)] as const
}

export function getFirmwareFirmwareHashAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashAccountsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashAccountsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashConfigIssuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/config-issues', toValue(params)] as const
}

export function getFirmwareFirmwareHashConfigIssuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashConfigIssuesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        ['config-issues'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashConfigIssues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashConfigIssuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashConfigIssuesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          ['config-issues'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashExpiredCertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/expired-certs', toValue(params)] as const
}

export function getFirmwareFirmwareHashExpiredCertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashExpiredCertsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        ['expired-certs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashExpiredCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashExpiredCertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashExpiredCertsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          ['expired-certs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashPrivateKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/private-keys', toValue(params)] as const
}

export function getFirmwareFirmwareHashPrivateKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashPrivateKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        ['private-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashPrivateKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashPrivateKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashPrivateKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          ['private-keys'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashRiskQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/risk', toValue(params)] as const
}

export function getFirmwareFirmwareHashRiskQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashRiskQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        .risk.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashRisk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashRiskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashRiskQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          .risk.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashWeakCertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/weak-certs', toValue(params)] as const
}

export function getFirmwareFirmwareHashWeakCertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashWeakCertsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        ['weak-certs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashWeakCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashWeakCertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashWeakCertsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          ['weak-certs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashWeakKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
) {
  return ['firmware', '/firmware/{firmware_hash}/weak-keys', toValue(params)] as const
}

export function getFirmwareFirmwareHashWeakKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getFirmwareFirmwareHashWeakKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .firmware(toValue(params))
        ['weak-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFirmwareFirmwareHashWeakKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.firmware>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFirmwareFirmwareHashWeakKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFirmwareFirmwareHashWeakKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .firmware(toValue(params))
          ['weak-keys'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
