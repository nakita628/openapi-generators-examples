import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.device.detect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.device.detect.post>[0]
          options?: Parameters<typeof client.device.detect.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/accounts', params] as const
}

export function getFirmwareFirmwareHashAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashAccountsQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashAccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashAccountsQueryKey>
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
      ...getFirmwareFirmwareHashAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashConfigIssuesQueryKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/config-issues', params] as const
}

export function getFirmwareFirmwareHashConfigIssuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashConfigIssuesQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashConfigIssuesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        ['config-issues'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashConfigIssuesQueryKey>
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
      ...getFirmwareFirmwareHashConfigIssuesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashConfigIssues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashConfigIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashConfigIssuesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashExpiredCertsQueryKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/expired-certs', params] as const
}

export function getFirmwareFirmwareHashExpiredCertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashExpiredCertsQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashExpiredCertsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        ['expired-certs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashExpiredCertsQueryKey>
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
      ...getFirmwareFirmwareHashExpiredCertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashExpiredCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashExpiredCertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashExpiredCertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashPrivateKeysQueryKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/private-keys', params] as const
}

export function getFirmwareFirmwareHashPrivateKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashPrivateKeysQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashPrivateKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        ['private-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashPrivateKeysQueryKey>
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
      ...getFirmwareFirmwareHashPrivateKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashPrivateKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashPrivateKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashPrivateKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashRiskQueryKey(params: Parameters<typeof client.firmware>[0]) {
  return ['firmware', '/firmware/{firmware_hash}/risk', params] as const
}

export function getFirmwareFirmwareHashRiskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashRiskQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashRiskQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        .risk.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashRiskQueryKey>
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
      ...getFirmwareFirmwareHashRiskQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashRisk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashRiskQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashWeakCertsQueryKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/weak-certs', params] as const
}

export function getFirmwareFirmwareHashWeakCertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashWeakCertsQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashWeakCertsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        ['weak-certs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashWeakCertsQueryKey>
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
      ...getFirmwareFirmwareHashWeakCertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashWeakCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashWeakCertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashWeakCertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFirmwareFirmwareHashWeakKeysQueryKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/weak-keys', params] as const
}

export function getFirmwareFirmwareHashWeakKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFirmwareFirmwareHashWeakKeysQueryKey>
  >({
    queryKey: getFirmwareFirmwareHashWeakKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .firmware(params)
        ['weak-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashWeakKeysQueryKey>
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
      ...getFirmwareFirmwareHashWeakKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFirmwareFirmwareHashWeakKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFirmwareFirmwareHashWeakKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFirmwareFirmwareHashWeakKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
