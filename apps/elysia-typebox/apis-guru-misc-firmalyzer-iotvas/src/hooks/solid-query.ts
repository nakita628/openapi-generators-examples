import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostDeviceDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.device.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.device.detect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.device.detect.post>[0]
            options?: Parameters<typeof client.device.detect.post>[1]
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
    const mutationDefaults = getPostDeviceDetectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashAccountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashConfigIssues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashConfigIssuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashConfigIssuesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashExpiredCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashExpiredCertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashExpiredCertsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashPrivateKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashPrivateKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashPrivateKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashRisk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashRiskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashRiskQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashWeakCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashWeakCertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashWeakCertsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFirmwareFirmwareHashWeakKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.firmware>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFirmwareFirmwareHashWeakKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFirmwareFirmwareHashWeakKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
