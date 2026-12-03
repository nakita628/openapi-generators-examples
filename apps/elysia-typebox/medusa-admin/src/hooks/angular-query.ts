import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getAdminApiKeysQueryKey(
  options?: Parameters<(typeof client.admin)['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/api-keys', keyArgs] as const
}

export function getAdminApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.admin)['api-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminApiKeysQueryKey>
  >({
    queryKey: getAdminApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['api-keys']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['api-keys']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminApiKeysQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminApiKeysMutationKey() {
  return ['admin', '/admin/api-keys', 'POST'] as const
}

export function getPostAdminApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['api-keys']['post']>[0]
      options?: Parameters<(typeof client.admin)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['api-keys']['post']>[0]
          options?: Parameters<(typeof client.admin)['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminApiKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminApiKeysIdQueryKey(
  params: Parameters<(typeof client.admin)['api-keys']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/api-keys/{id}', params, keyArgs] as const
}

export function getAdminApiKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['api-keys']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminApiKeysIdQueryKey>
  >({
    queryKey: getAdminApiKeysIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['api-keys'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminApiKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['api-keys']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminApiKeysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminApiKeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminApiKeysIdMutationKey() {
  return ['admin', '/admin/api-keys/{id}', 'POST'] as const
}

export function getPostAdminApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['api-keys']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['api-keys'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['api-keys']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminApiKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminApiKeysIdMutationKey() {
  return ['admin', '/admin/api-keys/{id}', 'DELETE'] as const
}

export function getDeleteAdminApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminApiKeysIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminApiKeysIdRevokeMutationKey() {
  return ['admin', '/admin/api-keys/{id}/revoke', 'POST'] as const
}

export function getPostAdminApiKeysIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminApiKeysIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['api-keys'](params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminApiKeysIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['api-keys']>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminApiKeysIdRevokeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminApiKeysIdSalesChannelsMutationKey() {
  return ['admin', '/admin/api-keys/{id}/sales-channels', 'POST'] as const
}

export function getPostAdminApiKeysIdSalesChannelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminApiKeysIdSalesChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['api-keys'](params)['sales-channels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminApiKeysIdSalesChannels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['api-keys']>['sales-channels']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminApiKeysIdSalesChannelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminAuditLogsQueryKey(
  options?: Parameters<(typeof client.admin)['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/audit-logs', keyArgs] as const
}

export function getAdminAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['audit-logs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['audit-logs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAuditLogsQueryKey>
  >({
    queryKey: getAdminAuditLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['audit-logs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminAuditLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['audit-logs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['audit-logs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminAuditLogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminAuditLogsIdQueryKey(
  params: Parameters<(typeof client.admin)['audit-logs']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['audit-logs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/audit-logs/{id}', params, keyArgs] as const
}

export function getAdminAuditLogsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['audit-logs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['audit-logs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['audit-logs']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['audit-logs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['audit-logs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAuditLogsIdQueryKey>
  >({
    queryKey: getAdminAuditLogsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['audit-logs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminAuditLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['audit-logs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['audit-logs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['audit-logs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['audit-logs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAuditLogsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['audit-logs']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminAuditLogsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getAdminCampaignsQueryKey(
  options?: Parameters<typeof client.admin.campaigns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/campaigns', keyArgs] as const
}

export function getAdminCampaignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.campaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.campaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.campaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCampaignsQueryKey>
  >({
    queryKey: getAdminCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.admin.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.campaigns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.campaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.campaigns.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCampaignsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminCampaignsMutationKey() {
  return ['admin', '/admin/campaigns', 'POST'] as const
}

export function getPostAdminCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.campaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.campaigns.post>[0]
      options?: Parameters<typeof client.admin.campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.campaigns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.campaigns.post>[0]
          options?: Parameters<typeof client.admin.campaigns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCampaignsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCampaignsIdQueryKey(
  params: Parameters<typeof client.admin.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.admin.campaigns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/campaigns/{id}', params, keyArgs] as const
}

export function getAdminCampaignsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.admin.campaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCampaignsIdQueryKey>
  >({
    queryKey: getAdminCampaignsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .campaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.campaigns>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCampaignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.campaigns>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCampaignsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminCampaignsIdMutationKey() {
  return ['admin', '/admin/campaigns/{id}', 'POST'] as const
}

export function getPostAdminCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.campaigns>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.campaigns>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.campaigns(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.campaigns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.campaigns>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.campaigns>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCampaignsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminCampaignsIdMutationKey() {
  return ['admin', '/admin/campaigns/{id}', 'DELETE'] as const
}

export function getDeleteAdminCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.campaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.campaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.campaigns(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.campaigns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.campaigns>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.campaigns>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminCampaignsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminCampaignsIdPromotionsMutationKey() {
  return ['admin', '/admin/campaigns/{id}/promotions', 'POST'] as const
}

export function getPostAdminCampaignsIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['promotions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.campaigns>['promotions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.campaigns>['promotions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCampaignsIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.campaigns(params).promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCampaignsIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.campaigns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.campaigns>['promotions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.campaigns>['promotions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.campaigns>['promotions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCampaignsIdPromotionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminClaimsQueryKey(options?: Parameters<typeof client.admin.claims.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/claims', keyArgs] as const
}

export function getAdminClaimsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.claims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.claims.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.claims.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.claims.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminClaimsQueryKey>
  >({
    queryKey: getAdminClaimsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.claims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminClaims<
  TData = Extract<Awaited<ReturnType<typeof client.admin.claims.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.claims.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.claims.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminClaimsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.claims.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminClaimsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminClaimsMutationKey() {
  return ['admin', '/admin/claims', 'POST'] as const
}

export function getPostAdminClaimsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.claims.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.claims.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.claims.post>[0]
      options?: Parameters<typeof client.admin.claims.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaims<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.claims.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.claims.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.claims.post>[0]
          options?: Parameters<typeof client.admin.claims.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminClaimsIdQueryKey(
  params: Parameters<typeof client.admin.claims>[0],
  options?: Parameters<ReturnType<typeof client.admin.claims>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/claims/{id}', params, keyArgs] as const
}

export function getAdminClaimsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.claims>[0],
  options?: Parameters<ReturnType<typeof client.admin.claims>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminClaimsIdQueryKey>
  >({
    queryKey: getAdminClaimsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .claims(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminClaimsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminClaimsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.claims>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminClaimsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminClaimsIdCancelMutationKey() {
  return ['admin', '/admin/claims/{id}/cancel', 'POST'] as const
}

export function getPostAdminClaimsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.claims>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.claims>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.claims>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.claims>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdClaimItemsMutationKey() {
  return ['admin', '/admin/claims/{id}/claim-items', 'POST'] as const
}

export function getPostAdminClaimsIdClaimItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.claims>['claim-items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.claims>['claim-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdClaimItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims(params)['claim-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdClaimItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.claims>['claim-items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.claims>['claim-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdClaimItemsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdClaimItemsActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/claim-items/{action_id}', 'POST'] as const
}

export function getPostAdminClaimsIdClaimItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['claim-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdClaimItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        ['claim-items'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdClaimItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.claims>['claim-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdClaimItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminClaimsIdClaimItemsActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/claim-items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminClaimsIdClaimItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['claim-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClaimsIdClaimItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        ['claim-items'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminClaimsIdClaimItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.claims>['claim-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['claim-items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClaimsIdClaimItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdInboundItemsMutationKey() {
  return ['admin', '/admin/claims/{id}/inbound/items', 'POST'] as const
}

export function getPostAdminClaimsIdInboundItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdInboundItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims(params).inbound.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdInboundItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.claims>['inbound']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdInboundItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdInboundItemsActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/inbound/items/{action_id}', 'POST'] as const
}

export function getPostAdminClaimsIdInboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdInboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .inbound.items(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdInboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdInboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminClaimsIdInboundItemsActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/inbound/items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminClaimsIdInboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClaimsIdInboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .inbound.items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminClaimsIdInboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.claims>['inbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClaimsIdInboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdInboundShippingMethodMutationKey() {
  return ['admin', '/admin/claims/{id}/inbound/shipping-method', 'POST'] as const
}

export function getPostAdminClaimsIdInboundShippingMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdInboundShippingMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .inbound['shipping-method'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdInboundShippingMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.claims>['inbound']['shipping-method']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdInboundShippingMethodMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdInboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/inbound/shipping-method/{action_id}', 'POST'] as const
}

export function getPostAdminClaimsIdInboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdInboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .inbound['shipping-method'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdInboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.claims>['inbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.claims>['inbound']['shipping-method']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdInboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminClaimsIdInboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/inbound/shipping-method/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminClaimsIdInboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClaimsIdInboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .inbound['shipping-method'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminClaimsIdInboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['inbound']['shipping-method']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.claims>['inbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.claims>['inbound']['shipping-method']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.claims>['inbound']['shipping-method']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.claims>['inbound']['shipping-method']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClaimsIdInboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdOutboundItemsMutationKey() {
  return ['admin', '/admin/claims/{id}/outbound/items', 'POST'] as const
}

export function getPostAdminClaimsIdOutboundItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdOutboundItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims(params).outbound.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdOutboundItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.claims>['outbound']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdOutboundItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdOutboundItemsActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/outbound/items/{action_id}', 'POST'] as const
}

export function getPostAdminClaimsIdOutboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdOutboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .outbound.items(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdOutboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdOutboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminClaimsIdOutboundItemsActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/outbound/items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminClaimsIdOutboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClaimsIdOutboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .outbound.items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminClaimsIdOutboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.claims>['outbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.claims>['outbound']['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClaimsIdOutboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdOutboundShippingMethodMutationKey() {
  return ['admin', '/admin/claims/{id}/outbound/shipping-method', 'POST'] as const
}

export function getPostAdminClaimsIdOutboundShippingMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdOutboundShippingMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .outbound['shipping-method'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdOutboundShippingMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.claims>['outbound']['shipping-method']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdOutboundShippingMethodMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdOutboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/outbound/shipping-method/{action_id}', 'POST'] as const
}

export function getPostAdminClaimsIdOutboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdOutboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .outbound['shipping-method'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdOutboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdOutboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminClaimsIdOutboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/claims/{id}/outbound/shipping-method/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminClaimsIdOutboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.claims>[0],
  params2: Parameters<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClaimsIdOutboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .claims(params)
        .outbound['shipping-method'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminClaimsIdOutboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.claims>['outbound']['shipping-method']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.claims>['outbound']['shipping-method']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClaimsIdOutboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminClaimsIdRequestMutationKey() {
  return ['admin', '/admin/claims/{id}/request', 'POST'] as const
}

export function getPostAdminClaimsIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.claims>['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.claims>['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClaimsIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims(params).request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminClaimsIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.claims>['request']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.claims>['request']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClaimsIdRequestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminClaimsIdRequestMutationKey() {
  return ['admin', '/admin/claims/{id}/request', 'DELETE'] as const
}

export function getDeleteAdminClaimsIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.claims>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.claims>['request']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.claims>['request']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClaimsIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.claims(params).request.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminClaimsIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.claims>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.claims>['request']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.claims>['request']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.claims>['request']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClaimsIdRequestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCollectionsQueryKey(
  options?: Parameters<typeof client.admin.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/collections', keyArgs] as const
}

export function getAdminCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCollectionsQueryKey>
  >({
    queryKey: getAdminCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.collections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminCollectionsMutationKey() {
  return ['admin', '/admin/collections', 'POST'] as const
}

export function getPostAdminCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.collections.post>[0]
      options?: Parameters<typeof client.admin.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.collections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.collections.post>[0]
          options?: Parameters<typeof client.admin.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCollectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCollectionsIdQueryKey(
  params: Parameters<typeof client.admin.collections>[0],
  options?: Parameters<ReturnType<typeof client.admin.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/collections/{id}', params, keyArgs] as const
}

export function getAdminCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.collections>[0],
  options?: Parameters<ReturnType<typeof client.admin.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCollectionsIdQueryKey>
  >({
    queryKey: getAdminCollectionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.collections>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCollectionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminCollectionsIdMutationKey() {
  return ['admin', '/admin/collections/{id}', 'POST'] as const
}

export function getPostAdminCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.collections>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.collections>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.collections>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.collections(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.collections>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.collections>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.collections>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCollectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminCollectionsIdMutationKey() {
  return ['admin', '/admin/collections/{id}', 'DELETE'] as const
}

export function getDeleteAdminCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminCollectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminCollectionsIdProductsMutationKey() {
  return ['admin', '/admin/collections/{id}/products', 'POST'] as const
}

export function getPostAdminCollectionsIdProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.collections>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.collections>['products']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.collections>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCollectionsIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.collections(params).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCollectionsIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.collections>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.collections>['products']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.collections>['products']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.collections>['products']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCollectionsIdProductsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCurrenciesQueryKey(
  options?: Parameters<typeof client.admin.currencies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/currencies', keyArgs] as const
}

export function getAdminCurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.currencies.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCurrenciesQueryKey>
  >({
    queryKey: getAdminCurrenciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.admin.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.currencies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.currencies.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCurrenciesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminCurrenciesCodeQueryKey(
  params: Parameters<typeof client.admin.currencies>[0],
  options?: Parameters<ReturnType<typeof client.admin.currencies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/currencies/{code}', params, keyArgs] as const
}

export function getAdminCurrenciesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.currencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.currencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.currencies>[0],
  options?: Parameters<ReturnType<typeof client.admin.currencies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.currencies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCurrenciesCodeQueryKey>
  >({
    queryKey: getAdminCurrenciesCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .currencies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCurrenciesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.currencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.currencies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.currencies>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.currencies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCurrenciesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.currencies>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCurrenciesCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdminCustomerGroupsQueryKey(
  options?: Parameters<(typeof client.admin)['customer-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/customer-groups', keyArgs] as const
}

export function getAdminCustomerGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['customer-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['customer-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['customer-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['customer-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomerGroupsQueryKey>
  >({
    queryKey: getAdminCustomerGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['customer-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCustomerGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['customer-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['customer-groups']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['customer-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCustomerGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['customer-groups']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCustomerGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminCustomerGroupsMutationKey() {
  return ['admin', '/admin/customer-groups', 'POST'] as const
}

export function getPostAdminCustomerGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['customer-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['customer-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['customer-groups']['post']>[0]
      options?: Parameters<(typeof client.admin)['customer-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomerGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['customer-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomerGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['customer-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['customer-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['customer-groups']['post']>[0]
          options?: Parameters<(typeof client.admin)['customer-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomerGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCustomerGroupsIdQueryKey(
  params: Parameters<(typeof client.admin)['customer-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/customer-groups/{id}', params, keyArgs] as const
}

export function getAdminCustomerGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['customer-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomerGroupsIdQueryKey>
  >({
    queryKey: getAdminCustomerGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['customer-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCustomerGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['customer-groups']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCustomerGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCustomerGroupsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminCustomerGroupsIdMutationKey() {
  return ['admin', '/admin/customer-groups/{id}', 'POST'] as const
}

export function getPostAdminCustomerGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['customer-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomerGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['customer-groups'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomerGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['customer-groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomerGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminCustomerGroupsIdMutationKey() {
  return ['admin', '/admin/customer-groups/{id}', 'DELETE'] as const
}

export function getDeleteAdminCustomerGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['customer-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminCustomerGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['customer-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminCustomerGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['customer-groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminCustomerGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminCustomerGroupsIdCustomersMutationKey() {
  return ['admin', '/admin/customer-groups/{id}/customers', 'POST'] as const
}

export function getPostAdminCustomerGroupsIdCustomersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['customer-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomerGroupsIdCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['customer-groups'](params).customers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomerGroupsIdCustomers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['customer-groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['customer-groups']>['customers']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomerGroupsIdCustomersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCustomersQueryKey(
  options?: Parameters<typeof client.admin.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/customers', keyArgs] as const
}

export function getAdminCustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomersQueryKey>
  >({
    queryKey: getAdminCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.customers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.customers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCustomersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminCustomersMutationKey() {
  return ['admin', '/admin/customers', 'POST'] as const
}

export function getPostAdminCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.customers.post>[0]
      options?: Parameters<typeof client.admin.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.customers.post>[0]
          options?: Parameters<typeof client.admin.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminCustomersExportMutationKey() {
  return ['admin', '/admin/customers/export', 'POST'] as const
}

export function getPostAdminCustomersExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.customers.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.customers.export.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.customers.export.post>[0]
      options?: Parameters<typeof client.admin.customers.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomersExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.customers.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomersExport<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.customers.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.customers.export.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.customers.export.post>[0]
          options?: Parameters<typeof client.admin.customers.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomersExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCustomersIdQueryKey(
  params: Parameters<typeof client.admin.customers>[0],
  options?: Parameters<ReturnType<typeof client.admin.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/customers/{id}', params, keyArgs] as const
}

export function getAdminCustomersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.customers>[0],
  options?: Parameters<ReturnType<typeof client.admin.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomersIdQueryKey>
  >({
    queryKey: getAdminCustomersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.customers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCustomersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminCustomersIdMutationKey() {
  return ['admin', '/admin/customers/{id}', 'POST'] as const
}

export function getPostAdminCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.customers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.customers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.customers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.customers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.customers>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.customers>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.customers>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminCustomersIdMutationKey() {
  return ['admin', '/admin/customers/{id}', 'DELETE'] as const
}

export function getDeleteAdminCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminCustomersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCustomersIdAddressesQueryKey(
  params: Parameters<typeof client.admin.customers>[0],
  options?: Parameters<ReturnType<typeof client.admin.customers>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/customers/{id}/addresses', params, keyArgs] as const
}

export function getAdminCustomersIdAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.customers>[0],
  options?: Parameters<ReturnType<typeof client.admin.customers>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomersIdAddressesQueryKey>
  >({
    queryKey: getAdminCustomersIdAddressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .customers(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCustomersIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCustomersIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.customers>['addresses']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCustomersIdAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminCustomersIdAddressesMutationKey() {
  return ['admin', '/admin/customers/{id}/addresses', 'POST'] as const
}

export function getPostAdminCustomersIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.customers>['addresses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.customers>['addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomersIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.customers(params).addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomersIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.customers>['addresses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.customers>['addresses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.customers>['addresses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomersIdAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminCustomersIdAddressesAddressIdQueryKey(
  params: Parameters<typeof client.admin.customers>[0],
  params2: Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/customers/{id}/addresses/{address_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdminCustomersIdAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.customers>[0],
  params2: Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomersIdAddressesAddressIdQueryKey>
  >({
    queryKey: getAdminCustomersIdAddressesAddressIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .customers(params)
        .addresses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminCustomersIdAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCustomersIdAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCustomersIdAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAdminCustomersIdAddressesAddressIdMutationKey() {
  return ['admin', '/admin/customers/{id}/addresses/{address_id}', 'POST'] as const
}

export function getPostAdminCustomersIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.customers>[0],
  params2: Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomersIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .customers(params)
        .addresses(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomersIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomersIdAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminCustomersIdAddressesAddressIdMutationKey() {
  return ['admin', '/admin/customers/{id}/addresses/{address_id}', 'DELETE'] as const
}

export function getDeleteAdminCustomersIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.customers>[0],
  params2: Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminCustomersIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .customers(params)
        .addresses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminCustomersIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.customers>['addresses']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.customers>['addresses']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminCustomersIdAddressesAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminCustomersIdCustomerGroupsMutationKey() {
  return ['admin', '/admin/customers/{id}/customer-groups', 'POST'] as const
}

export function getPostAdminCustomersIdCustomerGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.customers>['customer-groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.customers>['customer-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.customers>['customer-groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.customers>['customer-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomersIdCustomerGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .customers(params)
        ['customer-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminCustomersIdCustomerGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.customers>['customer-groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.customers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.customers>['customer-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.customers>['customer-groups']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.customers>['customer-groups']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminCustomersIdCustomerGroupsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminDraftOrdersQueryKey(
  options?: Parameters<(typeof client.admin)['draft-orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/draft-orders', keyArgs] as const
}

export function getAdminDraftOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['draft-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['draft-orders']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['draft-orders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['draft-orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDraftOrdersQueryKey>
  >({
    queryKey: getAdminDraftOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['draft-orders'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminDraftOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['draft-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['draft-orders']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['draft-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDraftOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['draft-orders']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminDraftOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminDraftOrdersMutationKey() {
  return ['admin', '/admin/draft-orders', 'POST'] as const
}

export function getPostAdminDraftOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['draft-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['draft-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['draft-orders']['post']>[0]
      options?: Parameters<(typeof client.admin)['draft-orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['draft-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['draft-orders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['draft-orders']['post']>[0]
          options?: Parameters<(typeof client.admin)['draft-orders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminDraftOrdersIdQueryKey(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/draft-orders/{id}', params, keyArgs] as const
}

export function getAdminDraftOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDraftOrdersIdQueryKey>
  >({
    queryKey: getAdminDraftOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['draft-orders'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminDraftOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminDraftOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminDraftOrdersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminDraftOrdersIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}', 'POST'] as const
}

export function getPostAdminDraftOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminDraftOrdersIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}', 'DELETE'] as const
}

export function getDeleteAdminDraftOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDraftOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminDraftOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminDraftOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdConvertToOrderMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/convert-to-order', 'POST'] as const
}

export function getPostAdminDraftOrdersIdConvertToOrderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdConvertToOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)['convert-to-order'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdConvertToOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['convert-to-order']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdConvertToOrderMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminDraftOrdersIdEditMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit', 'DELETE'] as const
}

export function getDeleteAdminDraftOrdersIdEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDraftOrdersIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminDraftOrdersIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminDraftOrdersIdEditMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditConfirmMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/confirm', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.confirm.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['confirm']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditConfirmMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditItemsMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/items', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.items.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditItemsItemItemIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/items/item/{item_id}', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditItemsItemItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditItemsItemItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit.items.item(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditItemsItemItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']['item']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditItemsItemItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditItemsActionIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/items/{action_id}', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit.items(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminDraftOrdersIdEditItemsActionIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminDraftOrdersIdEditItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDraftOrdersIdEditItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit.items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminDraftOrdersIdEditItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminDraftOrdersIdEditItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditPromotionsMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/promotions', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditPromotionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.promotions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditPromotionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminDraftOrdersIdEditPromotionsMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/promotions', 'DELETE'] as const
}

export function getDeleteAdminDraftOrdersIdEditPromotionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDraftOrdersIdEditPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.promotions.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminDraftOrdersIdEditPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['promotions']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminDraftOrdersIdEditPromotionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditRequestMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/request', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit.request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['request']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditShippingMethodsMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/shipping-methods', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditShippingMethodsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['draft-orders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditShippingMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params).edit[
        'shipping-methods'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditShippingMethods<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditShippingMethodsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationKey() {
  return [
    'admin',
    '/admin/draft-orders/{id}/edit/shipping-methods/method/{method_id}',
    'POST',
  ] as const
}

export function getPostAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit['shipping-methods'].method(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditShippingMethodsMethodMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.admin)['draft-orders']
                >['edit']['shipping-methods']['method']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.admin)['draft-orders']
              >['edit']['shipping-methods']['method']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.admin)['draft-orders']
              >['edit']['shipping-methods']['method']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationKey() {
  return [
    'admin',
    '/admin/draft-orders/{id}/edit/shipping-methods/method/{method_id}',
    'DELETE',
  ] as const
}

export function getDeleteAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit['shipping-methods'].method(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminDraftOrdersIdEditShippingMethodsMethodMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']['method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.admin)['draft-orders']
                >['edit']['shipping-methods']['method']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.admin)['draft-orders']
              >['edit']['shipping-methods']['method']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.admin)['draft-orders']
              >['edit']['shipping-methods']['method']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAdminDraftOrdersIdEditShippingMethodsMethodMethodIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminDraftOrdersIdEditShippingMethodsActionIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/shipping-methods/{action_id}', 'POST'] as const
}

export function getPostAdminDraftOrdersIdEditShippingMethodsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDraftOrdersIdEditShippingMethodsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit['shipping-methods'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminDraftOrdersIdEditShippingMethodsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminDraftOrdersIdEditShippingMethodsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminDraftOrdersIdEditShippingMethodsActionIdMutationKey() {
  return ['admin', '/admin/draft-orders/{id}/edit/shipping-methods/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminDraftOrdersIdEditShippingMethodsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDraftOrdersIdEditShippingMethodsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['draft-orders'](params)
        .edit['shipping-methods'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminDraftOrdersIdEditShippingMethodsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['draft-orders']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['draft-orders']>['edit']['shipping-methods']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminDraftOrdersIdEditShippingMethodsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminExchangesQueryKey(
  options?: Parameters<typeof client.admin.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/exchanges', keyArgs] as const
}

export function getAdminExchangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.exchanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminExchangesQueryKey>
  >({
    queryKey: getAdminExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminExchanges<
  TData = Extract<Awaited<ReturnType<typeof client.admin.exchanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.exchanges.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.exchanges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.exchanges.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminExchangesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminExchangesMutationKey() {
  return ['admin', '/admin/exchanges', 'POST'] as const
}

export function getPostAdminExchangesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.exchanges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.exchanges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.exchanges.post>[0]
      options?: Parameters<typeof client.admin.exchanges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.exchanges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchanges<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.exchanges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.exchanges.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.exchanges.post>[0]
          options?: Parameters<typeof client.admin.exchanges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminExchangesIdQueryKey(
  params: Parameters<typeof client.admin.exchanges>[0],
  options?: Parameters<ReturnType<typeof client.admin.exchanges>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/exchanges/{id}', params, keyArgs] as const
}

export function getAdminExchangesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  options?: Parameters<ReturnType<typeof client.admin.exchanges>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminExchangesIdQueryKey>
  >({
    queryKey: getAdminExchangesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminExchangesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminExchangesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.exchanges>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminExchangesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminExchangesIdCancelMutationKey() {
  return ['admin', '/admin/exchanges/{id}/cancel', 'POST'] as const
}

export function getPostAdminExchangesIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.exchanges>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.exchanges>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.exchanges(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.exchanges>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.exchanges>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdInboundItemsMutationKey() {
  return ['admin', '/admin/exchanges/{id}/inbound/items', 'POST'] as const
}

export function getPostAdminExchangesIdInboundItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdInboundItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.exchanges(params).inbound.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdInboundItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.exchanges>['inbound']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdInboundItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdInboundItemsActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/inbound/items/{action_id}', 'POST'] as const
}

export function getPostAdminExchangesIdInboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdInboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .inbound.items(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdInboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdInboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminExchangesIdInboundItemsActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/inbound/items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminExchangesIdInboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminExchangesIdInboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .inbound.items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminExchangesIdInboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminExchangesIdInboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdInboundShippingMethodMutationKey() {
  return ['admin', '/admin/exchanges/{id}/inbound/shipping-method', 'POST'] as const
}

export function getPostAdminExchangesIdInboundShippingMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdInboundShippingMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .inbound['shipping-method'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdInboundShippingMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdInboundShippingMethodMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdInboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/inbound/shipping-method/{action_id}', 'POST'] as const
}

export function getPostAdminExchangesIdInboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdInboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .inbound['shipping-method'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdInboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdInboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminExchangesIdInboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/inbound/shipping-method/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminExchangesIdInboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminExchangesIdInboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .inbound['shipping-method'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminExchangesIdInboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['inbound']['shipping-method']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminExchangesIdInboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdOutboundItemsMutationKey() {
  return ['admin', '/admin/exchanges/{id}/outbound/items', 'POST'] as const
}

export function getPostAdminExchangesIdOutboundItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdOutboundItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .outbound.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdOutboundItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.exchanges>['outbound']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdOutboundItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdOutboundItemsActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/outbound/items/{action_id}', 'POST'] as const
}

export function getPostAdminExchangesIdOutboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdOutboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .outbound.items(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdOutboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdOutboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminExchangesIdOutboundItemsActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/outbound/items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminExchangesIdOutboundItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminExchangesIdOutboundItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .outbound.items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminExchangesIdOutboundItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminExchangesIdOutboundItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdOutboundShippingMethodMutationKey() {
  return ['admin', '/admin/exchanges/{id}/outbound/shipping-method', 'POST'] as const
}

export function getPostAdminExchangesIdOutboundShippingMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdOutboundShippingMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .outbound['shipping-method'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdOutboundShippingMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdOutboundShippingMethodMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdOutboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/outbound/shipping-method/{action_id}', 'POST'] as const
}

export function getPostAdminExchangesIdOutboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdOutboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .outbound['shipping-method'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdOutboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdOutboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminExchangesIdOutboundShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/exchanges/{id}/outbound/shipping-method/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminExchangesIdOutboundShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.exchanges>[0],
  params2: Parameters<ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminExchangesIdOutboundShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .exchanges(params)
        .outbound['shipping-method'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminExchangesIdOutboundShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  params2: () => Parameters<
    ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.exchanges>['outbound']['shipping-method']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminExchangesIdOutboundShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminExchangesIdRequestMutationKey() {
  return ['admin', '/admin/exchanges/{id}/request', 'POST'] as const
}

export function getPostAdminExchangesIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminExchangesIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.exchanges(params).request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminExchangesIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminExchangesIdRequestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminExchangesIdRequestMutationKey() {
  return ['admin', '/admin/exchanges/{id}/request', 'DELETE'] as const
}

export function getDeleteAdminExchangesIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.exchanges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminExchangesIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.exchanges(params).request.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminExchangesIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.exchanges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.exchanges>['request']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.exchanges>['request']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminExchangesIdRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminFeatureFlagsQueryKey() {
  return ['admin', '/admin/feature-flags'] as const
}

export function getAdminFeatureFlagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['feature-flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['feature-flags']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['feature-flags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['feature-flags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFeatureFlagsQueryKey>
  >({
    queryKey: getAdminFeatureFlagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['feature-flags'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminFeatureFlags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['feature-flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['feature-flags']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['feature-flags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminFeatureFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['feature-flags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFeatureFlagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminFulfillmentProvidersQueryKey(
  options?: Parameters<(typeof client.admin)['fulfillment-providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/fulfillment-providers', keyArgs] as const
}

export function getAdminFulfillmentProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['fulfillment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['fulfillment-providers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['fulfillment-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['fulfillment-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFulfillmentProvidersQueryKey>
  >({
    queryKey: getAdminFulfillmentProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['fulfillment-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminFulfillmentProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['fulfillment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['fulfillment-providers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['fulfillment-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminFulfillmentProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['fulfillment-providers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminFulfillmentProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminFulfillmentProvidersIdOptionsQueryKey(
  params: Parameters<(typeof client.admin)['fulfillment-providers']>[0],
) {
  return ['admin', '/admin/fulfillment-providers/{id}/options', params] as const
}

export function getAdminFulfillmentProvidersIdOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['fulfillment-providers']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFulfillmentProvidersIdOptionsQueryKey>
  >({
    queryKey: getAdminFulfillmentProvidersIdOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['fulfillment-providers'](params).options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminFulfillmentProvidersIdOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['fulfillment-providers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminFulfillmentProvidersIdOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.admin)['fulfillment-providers']>['options']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminFulfillmentProvidersIdOptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteAdminFulfillmentSetsIdMutationKey() {
  return ['admin', '/admin/fulfillment-sets/{id}', 'DELETE'] as const
}

export function getDeleteAdminFulfillmentSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['fulfillment-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminFulfillmentSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['fulfillment-sets'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminFulfillmentSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminFulfillmentSetsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminFulfillmentSetsIdServiceZonesMutationKey() {
  return ['admin', '/admin/fulfillment-sets/{id}/service-zones', 'POST'] as const
}

export function getPostAdminFulfillmentSetsIdServiceZonesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['fulfillment-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFulfillmentSetsIdServiceZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['fulfillment-sets'](params)['service-zones'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminFulfillmentSetsIdServiceZones<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminFulfillmentSetsIdServiceZonesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminFulfillmentSetsIdServiceZonesZoneIdQueryKey(
  params: Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/fulfillment-sets/{id}/service-zones/{zone_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdminFulfillmentSetsIdServiceZonesZoneIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminFulfillmentSetsIdServiceZonesZoneIdQueryKey>
  >({
    queryKey: getAdminFulfillmentSetsIdServiceZonesZoneIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['fulfillment-sets'](params)
        ['service-zones'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminFulfillmentSetsIdServiceZonesZoneId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminFulfillmentSetsIdServiceZonesZoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminFulfillmentSetsIdServiceZonesZoneIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAdminFulfillmentSetsIdServiceZonesZoneIdMutationKey() {
  return ['admin', '/admin/fulfillment-sets/{id}/service-zones/{zone_id}', 'POST'] as const
}

export function getPostAdminFulfillmentSetsIdServiceZonesZoneIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFulfillmentSetsIdServiceZonesZoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['fulfillment-sets'](params)
        ['service-zones'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminFulfillmentSetsIdServiceZonesZoneId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminFulfillmentSetsIdServiceZonesZoneIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminFulfillmentSetsIdServiceZonesZoneIdMutationKey() {
  return ['admin', '/admin/fulfillment-sets/{id}/service-zones/{zone_id}', 'DELETE'] as const
}

export function getDeleteAdminFulfillmentSetsIdServiceZonesZoneIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminFulfillmentSetsIdServiceZonesZoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['fulfillment-sets'](params)
        ['service-zones'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminFulfillmentSetsIdServiceZonesZoneId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['fulfillment-sets']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['fulfillment-sets']>['service-zones']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminFulfillmentSetsIdServiceZonesZoneIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminFulfillmentsMutationKey() {
  return ['admin', '/admin/fulfillments', 'POST'] as const
}

export function getPostAdminFulfillmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.fulfillments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.fulfillments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.fulfillments.post>[0]
      options?: Parameters<typeof client.admin.fulfillments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFulfillmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.fulfillments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminFulfillments<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.fulfillments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.fulfillments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.fulfillments.post>[0]
          options?: Parameters<typeof client.admin.fulfillments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminFulfillmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminFulfillmentsIdCancelMutationKey() {
  return ['admin', '/admin/fulfillments/{id}/cancel', 'POST'] as const
}

export function getPostAdminFulfillmentsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.fulfillments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFulfillmentsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.fulfillments(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminFulfillmentsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.fulfillments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.fulfillments>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminFulfillmentsIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminFulfillmentsIdShipmentMutationKey() {
  return ['admin', '/admin/fulfillments/{id}/shipment', 'POST'] as const
}

export function getPostAdminFulfillmentsIdShipmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.fulfillments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminFulfillmentsIdShipmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.fulfillments(params).shipment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminFulfillmentsIdShipment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.fulfillments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.fulfillments>['shipment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminFulfillmentsIdShipmentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminGiftCardsQueryKey(
  options?: Parameters<(typeof client.admin)['gift-cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/gift-cards', keyArgs] as const
}

export function getAdminGiftCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['gift-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['gift-cards']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['gift-cards']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['gift-cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminGiftCardsQueryKey>
  >({
    queryKey: getAdminGiftCardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['gift-cards'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminGiftCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['gift-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['gift-cards']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['gift-cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminGiftCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['gift-cards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminGiftCardsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminGiftCardsMutationKey() {
  return ['admin', '/admin/gift-cards', 'POST'] as const
}

export function getPostAdminGiftCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['gift-cards']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['gift-cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['gift-cards']['post']>[0]
      options?: Parameters<(typeof client.admin)['gift-cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminGiftCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['gift-cards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminGiftCards<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['gift-cards']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['gift-cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['gift-cards']['post']>[0]
          options?: Parameters<(typeof client.admin)['gift-cards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminGiftCardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminGiftCardsIdQueryKey(
  params: Parameters<(typeof client.admin)['gift-cards']>[0],
) {
  return ['admin', '/admin/gift-cards/{id}', params] as const
}

export function getAdminGiftCardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['gift-cards']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminGiftCardsIdQueryKey>
  >({
    queryKey: getAdminGiftCardsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['gift-cards'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminGiftCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['gift-cards']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminGiftCardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminGiftCardsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminGiftCardsIdMutationKey() {
  return ['admin', '/admin/gift-cards/{id}', 'POST'] as const
}

export function getPostAdminGiftCardsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['gift-cards']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminGiftCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['gift-cards'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminGiftCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['gift-cards']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminGiftCardsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminGiftCardsIdOrdersQueryKey(
  params: Parameters<(typeof client.admin)['gift-cards']>[0],
) {
  return ['admin', '/admin/gift-cards/{id}/orders', params] as const
}

export function getAdminGiftCardsIdOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['gift-cards']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminGiftCardsIdOrdersQueryKey>
  >({
    queryKey: getAdminGiftCardsIdOrdersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['gift-cards'](params).orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminGiftCardsIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['gift-cards']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminGiftCardsIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['gift-cards']>['orders']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminGiftCardsIdOrdersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdminIndexDetailsQueryKey() {
  return ['admin', '/admin/index/details'] as const
}

export function getAdminIndexDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.index.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.index.details.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.index.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.index.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIndexDetailsQueryKey>
  >({
    queryKey: getAdminIndexDetailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.index.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminIndexDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.index.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.index.details.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.index.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIndexDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.index.details.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminIndexDetailsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminIndexSyncMutationKey() {
  return ['admin', '/admin/index/sync', 'POST'] as const
}

export function getPostAdminIndexSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.index.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.index.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.index.sync.post>[0]
      options?: Parameters<typeof client.admin.index.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminIndexSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.index.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminIndexSync<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.index.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.index.sync.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.index.sync.post>[0]
          options?: Parameters<typeof client.admin.index.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminIndexSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminInventoryItemsQueryKey(
  options?: Parameters<(typeof client.admin)['inventory-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/inventory-items', keyArgs] as const
}

export function getAdminInventoryItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['inventory-items']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['inventory-items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInventoryItemsQueryKey>
  >({
    queryKey: getAdminInventoryItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['inventory-items'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminInventoryItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['inventory-items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInventoryItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['inventory-items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminInventoryItemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminInventoryItemsMutationKey() {
  return ['admin', '/admin/inventory-items', 'POST'] as const
}

export function getPostAdminInventoryItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['inventory-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['inventory-items']['post']>[0]
      options?: Parameters<(typeof client.admin)['inventory-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['inventory-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['inventory-items']['post']>[0]
          options?: Parameters<(typeof client.admin)['inventory-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminInventoryItemsExportMutationKey() {
  return ['admin', '/admin/inventory-items/export', 'POST'] as const
}

export function getPostAdminInventoryItemsExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['inventory-items']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.admin)['inventory-items']['export']['post']>[0]
      options?: Parameters<(typeof client.admin)['inventory-items']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'].export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItemsExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['inventory-items']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['inventory-items']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.admin)['inventory-items']['export']['post']>[0]
          options?: Parameters<(typeof client.admin)['inventory-items']['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsExportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminInventoryItemsLocationLevelsBatchMutationKey() {
  return ['admin', '/admin/inventory-items/location-levels/batch', 'POST'] as const
}

export function getPostAdminInventoryItemsLocationLevelsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin)['inventory-items']['location-levels']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.admin)['inventory-items']['location-levels']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.admin)['inventory-items']['location-levels']['batch']['post']
      >[0]
      options?: Parameters<
        (typeof client.admin)['inventory-items']['location-levels']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsLocationLevelsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items']['location-levels'].batch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItemsLocationLevelsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin)['inventory-items']['location-levels']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.admin)['inventory-items']['location-levels']['batch']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.admin)['inventory-items']['location-levels']['batch']['post']
          >[0]
          options?: Parameters<
            (typeof client.admin)['inventory-items']['location-levels']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsLocationLevelsBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminInventoryItemsIdQueryKey(
  params: Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/inventory-items/{id}', params, keyArgs] as const
}

export function getAdminInventoryItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInventoryItemsIdQueryKey>
  >({
    queryKey: getAdminInventoryItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['inventory-items'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminInventoryItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInventoryItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminInventoryItemsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminInventoryItemsIdMutationKey() {
  return ['admin', '/admin/inventory-items/{id}', 'POST'] as const
}

export function getPostAdminInventoryItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminInventoryItemsIdMutationKey() {
  return ['admin', '/admin/inventory-items/{id}', 'DELETE'] as const
}

export function getDeleteAdminInventoryItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminInventoryItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminInventoryItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminInventoryItemsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminInventoryItemsIdLocationLevelsQueryKey(
  params: Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/inventory-items/{id}/location-levels', params, keyArgs] as const
}

export function getAdminInventoryItemsIdLocationLevelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInventoryItemsIdLocationLevelsQueryKey>
  >({
    queryKey: getAdminInventoryItemsIdLocationLevelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['inventory-items'](params)['location-levels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminInventoryItemsIdLocationLevels<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInventoryItemsIdLocationLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminInventoryItemsIdLocationLevelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminInventoryItemsIdLocationLevelsMutationKey() {
  return ['admin', '/admin/inventory-items/{id}/location-levels', 'POST'] as const
}

export function getPostAdminInventoryItemsIdLocationLevelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsIdLocationLevelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'](params)['location-levels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItemsIdLocationLevels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsIdLocationLevelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminInventoryItemsIdLocationLevelsBatchMutationKey() {
  return ['admin', '/admin/inventory-items/{id}/location-levels/batch', 'POST'] as const
}

export function getPostAdminInventoryItemsIdLocationLevelsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['inventory-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsIdLocationLevelsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'](params)[
        'location-levels'
      ].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItemsIdLocationLevelsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.admin)['inventory-items']
              >['location-levels']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['inventory-items']>['location-levels']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsIdLocationLevelsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminInventoryItemsIdLocationLevelsLocationIdMutationKey() {
  return ['admin', '/admin/inventory-items/{id}/location-levels/{location_id}', 'POST'] as const
}

export function getPostAdminInventoryItemsIdLocationLevelsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['inventory-items']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInventoryItemsIdLocationLevelsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'](params)
        ['location-levels'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInventoryItemsIdLocationLevelsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInventoryItemsIdLocationLevelsLocationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminInventoryItemsIdLocationLevelsLocationIdMutationKey() {
  return ['admin', '/admin/inventory-items/{id}/location-levels/{location_id}', 'DELETE'] as const
}

export function getDeleteAdminInventoryItemsIdLocationLevelsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['inventory-items']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['inventory-items']>['location-levels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminInventoryItemsIdLocationLevelsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['inventory-items'](params)
        ['location-levels'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminInventoryItemsIdLocationLevelsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['inventory-items']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['inventory-items']>['location-levels']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminInventoryItemsIdLocationLevelsLocationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminInvitesQueryKey(options?: Parameters<typeof client.admin.invites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/invites', keyArgs] as const
}

export function getAdminInvitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.invites.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.invites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.invites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInvitesQueryKey>
  >({
    queryKey: getAdminInvitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.invites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminInvites<
  TData = Extract<Awaited<ReturnType<typeof client.admin.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.invites.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.invites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.invites.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminInvitesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminInvitesMutationKey() {
  return ['admin', '/admin/invites', 'POST'] as const
}

export function getPostAdminInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.invites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.invites.post>[0]
      options?: Parameters<typeof client.admin.invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.invites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.invites.post>[0]
          options?: Parameters<typeof client.admin.invites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInvitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminInvitesAcceptMutationKey() {
  return ['admin', '/admin/invites/accept', 'POST'] as const
}

export function getPostAdminInvitesAcceptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.invites.accept.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.invites.accept.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.invites.accept.post>[0]
      options: Parameters<typeof client.admin.invites.accept.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInvitesAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.invites.accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInvitesAccept<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.invites.accept.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.invites.accept.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.invites.accept.post>[0]
          options: Parameters<typeof client.admin.invites.accept.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInvitesAcceptMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminInvitesIdQueryKey(
  params: Parameters<typeof client.admin.invites>[0],
  options?: Parameters<ReturnType<typeof client.admin.invites>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/invites/{id}', params, keyArgs] as const
}

export function getAdminInvitesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.invites>[0],
  options?: Parameters<ReturnType<typeof client.admin.invites>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.invites>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInvitesIdQueryKey>
  >({
    queryKey: getAdminInvitesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .invites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminInvitesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.invites>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.invites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInvitesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.invites>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminInvitesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteAdminInvitesIdMutationKey() {
  return ['admin', '/admin/invites/{id}', 'DELETE'] as const
}

export function getDeleteAdminInvitesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.invites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.invites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.invites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminInvitesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.invites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminInvitesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.invites>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.invites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.invites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.invites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminInvitesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminInvitesIdResendMutationKey() {
  return ['admin', '/admin/invites/{id}/resend', 'POST'] as const
}

export function getPostAdminInvitesIdResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.invites>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.invites>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.invites>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInvitesIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.invites(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminInvitesIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.invites>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.invites>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.invites>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.invites>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.invites>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminInvitesIdResendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminLayoutsConfigurationsQueryKey(
  options?: Parameters<typeof client.admin.layouts.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/layouts/configurations', keyArgs] as const
}

export function getAdminLayoutsConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.layouts.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.layouts.configurations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.admin.layouts.configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.layouts.configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminLayoutsConfigurationsQueryKey>
  >({
    queryKey: getAdminLayoutsConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.layouts.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminLayoutsConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.layouts.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.layouts.configurations.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.layouts.configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminLayoutsConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.layouts.configurations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminLayoutsConfigurationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminLayoutsZoneConfigurationQueryKey(
  params: Parameters<typeof client.admin.layouts>[0],
) {
  return ['admin', '/admin/layouts/{zone}/configuration', params] as const
}

export function getAdminLayoutsZoneConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.layouts>[0],
  options?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminLayoutsZoneConfigurationQueryKey>
  >({
    queryKey: getAdminLayoutsZoneConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .layouts(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminLayoutsZoneConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.layouts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminLayoutsZoneConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminLayoutsZoneConfigurationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminLayoutsZoneConfigurationMutationKey() {
  return ['admin', '/admin/layouts/{zone}/configuration', 'POST'] as const
}

export function getPostAdminLayoutsZoneConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.layouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminLayoutsZoneConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.layouts(params).configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminLayoutsZoneConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.layouts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminLayoutsZoneConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminLayoutsZoneConfigurationMutationKey() {
  return ['admin', '/admin/layouts/{zone}/configuration', 'DELETE'] as const
}

export function getDeleteAdminLayoutsZoneConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.layouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminLayoutsZoneConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.layouts(params).configuration.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminLayoutsZoneConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.layouts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.layouts>['configuration']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.layouts>['configuration']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.layouts>['configuration']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminLayoutsZoneConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminLocalesQueryKey(options?: Parameters<typeof client.admin.locales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/locales', keyArgs] as const
}

export function getAdminLocalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.locales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.locales.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.locales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.locales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminLocalesQueryKey>
  >({
    queryKey: getAdminLocalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.locales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminLocales<
  TData = Extract<Awaited<ReturnType<typeof client.admin.locales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.locales.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.locales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminLocalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.locales.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminLocalesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminLocalesCodeQueryKey(
  params: Parameters<typeof client.admin.locales>[0],
  options?: Parameters<ReturnType<typeof client.admin.locales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/locales/{code}', params, keyArgs] as const
}

export function getAdminLocalesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.locales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.locales>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.locales>[0],
  options?: Parameters<ReturnType<typeof client.admin.locales>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.locales>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminLocalesCodeQueryKey>
  >({
    queryKey: getAdminLocalesCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .locales(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminLocalesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.locales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.locales>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.locales>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.locales>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminLocalesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.locales>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminLocalesCodeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getAdminModulesQueryKey() {
  return ['admin', '/admin/modules'] as const
}

export function getAdminModulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.modules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.modules.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.modules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.modules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminModulesQueryKey>
  >({
    queryKey: getAdminModulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.modules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminModules<
  TData = Extract<Awaited<ReturnType<typeof client.admin.modules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.modules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.modules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminModulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.modules.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminModulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminNotificationsQueryKey(
  options?: Parameters<typeof client.admin.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/notifications', keyArgs] as const
}

export function getAdminNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminNotificationsQueryKey>
  >({
    queryKey: getAdminNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.notifications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminNotificationsIdQueryKey(
  params: Parameters<typeof client.admin.notifications>[0],
  options?: Parameters<ReturnType<typeof client.admin.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/notifications/{id}', params, keyArgs] as const
}

export function getAdminNotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.notifications>[0],
  options?: Parameters<ReturnType<typeof client.admin.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminNotificationsIdQueryKey>
  >({
    queryKey: getAdminNotificationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminNotificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.notifications>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminNotificationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminOrderChangesIdMutationKey() {
  return ['admin', '/admin/order-changes/{id}', 'POST'] as const
}

export function getPostAdminOrderChangesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['order-changes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['order-changes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['order-changes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['order-changes']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['order-changes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderChangesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-changes'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderChangesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['order-changes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-changes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['order-changes']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['order-changes']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['order-changes']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderChangesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsMutationKey() {
  return ['admin', '/admin/order-edits', 'POST'] as const
}

export function getPostAdminOrderEditsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['order-edits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['order-edits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['order-edits']['post']>[0]
      options?: Parameters<(typeof client.admin)['order-edits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEdits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['order-edits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['order-edits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['order-edits']['post']>[0]
          options?: Parameters<(typeof client.admin)['order-edits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminOrderEditsIdMutationKey() {
  return ['admin', '/admin/order-edits/{id}', 'DELETE'] as const
}

export function getDeleteAdminOrderEditsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['order-edits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOrderEditsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminOrderEditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminOrderEditsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdConfirmMutationKey() {
  return ['admin', '/admin/order-edits/{id}/confirm', 'POST'] as const
}

export function getPostAdminOrderEditsIdConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['order-edits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params).confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['order-edits']>['confirm']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdConfirmMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdItemsMutationKey() {
  return ['admin', '/admin/order-edits/{id}/items', 'POST'] as const
}

export function getPostAdminOrderEditsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['order-edits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdItemsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdItemsItemItemIdMutationKey() {
  return ['admin', '/admin/order-edits/{id}/items/item/{item_id}', 'POST'] as const
}

export function getPostAdminOrderEditsIdItemsItemItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['order-edits']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdItemsItemItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params)
        .items.item(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdItemsItemItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']['item']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdItemsItemItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdItemsActionIdMutationKey() {
  return ['admin', '/admin/order-edits/{id}/items/{action_id}', 'POST'] as const
}

export function getPostAdminOrderEditsIdItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['order-edits']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params)
        .items(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminOrderEditsIdItemsActionIdMutationKey() {
  return ['admin', '/admin/order-edits/{id}/items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminOrderEditsIdItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['order-edits']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOrderEditsIdItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params)
        .items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminOrderEditsIdItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['order-edits']>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminOrderEditsIdItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdRequestMutationKey() {
  return ['admin', '/admin/order-edits/{id}/request', 'POST'] as const
}

export function getPostAdminOrderEditsIdRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['order-edits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params).request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['order-edits']>['request']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['order-edits']>['request']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdShippingMethodMutationKey() {
  return ['admin', '/admin/order-edits/{id}/shipping-method', 'POST'] as const
}

export function getPostAdminOrderEditsIdShippingMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['order-edits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdShippingMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params)['shipping-method'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdShippingMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['order-edits']>['shipping-method']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdShippingMethodMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrderEditsIdShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/order-edits/{id}/shipping-method/{action_id}', 'POST'] as const
}

export function getPostAdminOrderEditsIdShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['order-edits']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrderEditsIdShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params)
        ['shipping-method'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrderEditsIdShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['order-edits']>['shipping-method']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrderEditsIdShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminOrderEditsIdShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/order-edits/{id}/shipping-method/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminOrderEditsIdShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['order-edits']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOrderEditsIdShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['order-edits'](params)
        ['shipping-method'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminOrderEditsIdShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['order-edits']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['order-edits']>['shipping-method']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['order-edits']>['shipping-method']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['order-edits']>['shipping-method']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.admin)['order-edits']>['shipping-method']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminOrderEditsIdShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminOrdersQueryKey(options?: Parameters<typeof client.admin.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/orders', keyArgs] as const
}

export function getAdminOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrdersQueryKey>
  >({
    queryKey: getAdminOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminOrders<
  TData = Extract<Awaited<ReturnType<typeof client.admin.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.orders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminOrdersExportMutationKey() {
  return ['admin', '/admin/orders/export', 'POST'] as const
}

export function getPostAdminOrdersExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.orders.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.orders.export.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.orders.export.post>[0]
      options?: Parameters<typeof client.admin.orders.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersExport<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.orders.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.orders.export.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.admin.orders.export.post>[0]
          options?: Parameters<typeof client.admin.orders.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminOrdersIdQueryKey(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/orders/{id}', params, keyArgs] as const
}

export function getAdminOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrdersIdQueryKey>
  >({
    queryKey: getAdminOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.orders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminOrdersIdMutationKey() {
  return ['admin', '/admin/orders/{id}', 'POST'] as const
}

export function getPostAdminOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.orders>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.orders>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdArchiveMutationKey() {
  return ['admin', '/admin/orders/{id}/archive', 'POST'] as const
}

export function getPostAdminOrdersIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.orders>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.orders>['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdArchiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdCancelMutationKey() {
  return ['admin', '/admin/orders/{id}/cancel', 'POST'] as const
}

export function getPostAdminOrdersIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.orders>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.orders>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminOrdersIdChangesQueryKey(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/orders/{id}/changes', params, keyArgs] as const
}

export function getAdminOrdersIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrdersIdChangesQueryKey>
  >({
    queryKey: getAdminOrdersIdChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .orders(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminOrdersIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['changes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrdersIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.orders>['changes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminOrdersIdChangesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminOrdersIdCompleteMutationKey() {
  return ['admin', '/admin/orders/{id}/complete', 'POST'] as const
}

export function getPostAdminOrdersIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.orders>['complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.orders>['complete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdCompleteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdCreditLinesMutationKey() {
  return ['admin', '/admin/orders/{id}/credit-lines', 'POST'] as const
}

export function getPostAdminOrdersIdCreditLinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['credit-lines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['credit-lines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.orders>['credit-lines']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['credit-lines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdCreditLinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params)['credit-lines'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdCreditLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['credit-lines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['credit-lines']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.orders>['credit-lines']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['credit-lines']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdCreditLinesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdFulfillmentsMutationKey() {
  return ['admin', '/admin/orders/{id}/fulfillments', 'POST'] as const
}

export function getPostAdminOrdersIdFulfillmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdFulfillmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).fulfillments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdFulfillments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdFulfillmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdFulfillmentsFulfillmentIdCancelMutationKey() {
  return ['admin', '/admin/orders/{id}/fulfillments/{fulfillment_id}/cancel', 'POST'] as const
}

export function getPostAdminOrdersIdFulfillmentsFulfillmentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.orders>[0],
  params2: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdFulfillmentsFulfillmentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .orders(params)
        .fulfillments(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdFulfillmentsFulfillmentIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.orders>['fulfillments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdFulfillmentsFulfillmentIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDeliveredMutationKey() {
  return [
    'admin',
    '/admin/orders/{id}/fulfillments/{fulfillment_id}/mark-as-delivered',
    'POST',
  ] as const
}

export function getPostAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDeliveredMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.orders>['fulfillments']
        >['mark-as-delivered']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.orders>[0],
  params2: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.orders>['fulfillments']
          >['mark-as-delivered']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.admin.orders>['fulfillments']
        >['mark-as-delivered']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.admin.orders>['fulfillments']
        >['mark-as-delivered']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDeliveredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .orders(params)
        .fulfillments(params2)
        ['mark-as-delivered'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDelivered<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.orders>['fulfillments']
        >['mark-as-delivered']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.orders>['fulfillments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.orders>['fulfillments']
              >['mark-as-delivered']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.orders>['fulfillments']
            >['mark-as-delivered']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.orders>['fulfillments']
            >['mark-as-delivered']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDeliveredMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdFulfillmentsFulfillmentIdShipmentsMutationKey() {
  return ['admin', '/admin/orders/{id}/fulfillments/{fulfillment_id}/shipments', 'POST'] as const
}

export function getPostAdminOrdersIdFulfillmentsFulfillmentIdShipmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.orders>[0],
  params2: Parameters<ReturnType<typeof client.admin.orders>['fulfillments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdFulfillmentsFulfillmentIdShipmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .orders(params)
        .fulfillments(params2)
        .shipments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdFulfillmentsFulfillmentIdShipments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.orders>['fulfillments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.orders>['fulfillments']
              >['shipments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.orders>['fulfillments']>['shipments']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdFulfillmentsFulfillmentIdShipmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminOrdersIdLineItemsQueryKey(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['line-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/orders/{id}/line-items', params, keyArgs] as const
}

export function getAdminOrdersIdLineItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['line-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['line-items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['line-items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['line-items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrdersIdLineItemsQueryKey>
  >({
    queryKey: getAdminOrdersIdLineItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .orders(params)
        ['line-items'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminOrdersIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['line-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['line-items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['line-items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrdersIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.orders>['line-items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminOrdersIdLineItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminOrdersIdPaymentSessionsAuthorizeMutationKey() {
  return ['admin', '/admin/orders/{id}/payment-sessions/authorize', 'POST'] as const
}

export function getPostAdminOrdersIdPaymentSessionsAuthorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdPaymentSessionsAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .orders(params)
        ['payment-sessions'].authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdPaymentSessionsAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.orders>['payment-sessions']['authorize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdPaymentSessionsAuthorizeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminOrdersIdPreviewQueryKey(params: Parameters<typeof client.admin.orders>[0]) {
  return ['admin', '/admin/orders/{id}/preview', params] as const
}

export function getAdminOrdersIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrdersIdPreviewQueryKey>
  >({
    queryKey: getAdminOrdersIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .orders(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminOrdersIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrdersIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.orders>['preview']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminOrdersIdPreviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdminOrdersIdShippingOptionsQueryKey(
  params: Parameters<typeof client.admin.orders>[0],
) {
  return ['admin', '/admin/orders/{id}/shipping-options', params] as const
}

export function getAdminOrdersIdShippingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['shipping-options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.orders>[0],
  options?: Parameters<ReturnType<typeof client.admin.orders>['shipping-options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['shipping-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrdersIdShippingOptionsQueryKey>
  >({
    queryKey: getAdminOrdersIdShippingOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .orders(params)
        ['shipping-options'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminOrdersIdShippingOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['shipping-options']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['shipping-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrdersIdShippingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.orders>['shipping-options']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminOrdersIdShippingOptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminOrdersIdTransferMutationKey() {
  return ['admin', '/admin/orders/{id}/transfer', 'POST'] as const
}

export function getPostAdminOrdersIdTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.orders>['transfer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.orders>['transfer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.orders>['transfer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdTransferMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdTransferCancelMutationKey() {
  return ['admin', '/admin/orders/{id}/transfer/cancel', 'POST'] as const
}

export function getPostAdminOrdersIdTransferCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdTransferCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).transfer.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdTransferCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.orders>['transfer']['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdTransferCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminOrdersIdTransferGuestMutationKey() {
  return ['admin', '/admin/orders/{id}/transfer/guest', 'POST'] as const
}

export function getPostAdminOrdersIdTransferGuestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrdersIdTransferGuestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.orders(params).transfer.guest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminOrdersIdTransferGuest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.orders>['transfer']['guest']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.orders>['transfer']['guest']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOrdersIdTransferGuestMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPaymentCollectionsMutationKey() {
  return ['admin', '/admin/payment-collections', 'POST'] as const
}

export function getPostAdminPaymentCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['payment-collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['payment-collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['payment-collections']['post']>[0]
      options?: Parameters<(typeof client.admin)['payment-collections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPaymentCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['payment-collections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPaymentCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['payment-collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['payment-collections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['payment-collections']['post']>[0]
          options?: Parameters<(typeof client.admin)['payment-collections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPaymentCollectionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminPaymentCollectionsIdMutationKey() {
  return ['admin', '/admin/payment-collections/{id}', 'DELETE'] as const
}

export function getDeleteAdminPaymentCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['payment-collections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['payment-collections']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['payment-collections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminPaymentCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['payment-collections'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminPaymentCollectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['payment-collections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['payment-collections']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['payment-collections']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminPaymentCollectionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPaymentCollectionsIdMarkAsPaidMutationKey() {
  return ['admin', '/admin/payment-collections/{id}/mark-as-paid', 'POST'] as const
}

export function getPostAdminPaymentCollectionsIdMarkAsPaidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['payment-collections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPaymentCollectionsIdMarkAsPaidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['payment-collections'](params)[
        'mark-as-paid'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPaymentCollectionsIdMarkAsPaid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['payment-collections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['payment-collections']>['mark-as-paid']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPaymentCollectionsIdMarkAsPaidMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPaymentCollectionsIdPaymentSessionsMutationKey() {
  return ['admin', '/admin/payment-collections/{id}/payment-sessions', 'POST'] as const
}

export function getPostAdminPaymentCollectionsIdPaymentSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['payment-collections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPaymentCollectionsIdPaymentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['payment-collections'](params)[
        'payment-sessions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPaymentCollectionsIdPaymentSessions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['payment-collections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['payment-collections']>['payment-sessions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPaymentCollectionsIdPaymentSessionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPaymentsQueryKey(
  options?: Parameters<typeof client.admin.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/payments', keyArgs] as const
}

export function getAdminPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPaymentsQueryKey>
  >({
    queryKey: getAdminPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPayments<
  TData = Extract<Awaited<ReturnType<typeof client.admin.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.payments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.payments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminPaymentsPaymentProvidersQueryKey(
  options: Parameters<(typeof client.admin.payments)['payment-providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/payments/payment-providers', keyArgs] as const
}

export function getAdminPaymentsPaymentProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.payments)['payment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.payments)['payment-providers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.admin.payments)['payment-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.payments)['payment-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPaymentsPaymentProvidersQueryKey>
  >({
    queryKey: getAdminPaymentsPaymentProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.payments['payment-providers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPaymentsPaymentProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.payments)['payment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.payments)['payment-providers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin.payments)['payment-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPaymentsPaymentProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.admin.payments)['payment-providers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdminPaymentsPaymentProvidersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getAdminPaymentsIdQueryKey(
  params: Parameters<typeof client.admin.payments>[0],
  options?: Parameters<ReturnType<typeof client.admin.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/payments/{id}', params, keyArgs] as const
}

export function getAdminPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.payments>[0],
  options?: Parameters<ReturnType<typeof client.admin.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPaymentsIdQueryKey>
  >({
    queryKey: getAdminPaymentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.payments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.payments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPaymentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminPaymentsIdCaptureMutationKey() {
  return ['admin', '/admin/payments/{id}/capture', 'POST'] as const
}

export function getPostAdminPaymentsIdCaptureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.payments>['capture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.payments>['capture']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.payments>['capture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPaymentsIdCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.payments(params).capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPaymentsIdCapture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['capture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.payments>['capture']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.payments>['capture']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.payments>['capture']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPaymentsIdCaptureMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPaymentsIdRefundMutationKey() {
  return ['admin', '/admin/payments/{id}/refund', 'POST'] as const
}

export function getPostAdminPaymentsIdRefundMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.payments>['refund']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.payments>['refund']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.payments>['refund']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPaymentsIdRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.payments(params).refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPaymentsIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.payments>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.payments>['refund']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.payments>['refund']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.payments>['refund']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPaymentsIdRefundMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPluginsQueryKey() {
  return ['admin', '/admin/plugins'] as const
}

export function getAdminPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPluginsQueryKey>
  >({
    queryKey: getAdminPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.admin.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.plugins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminPriceListsQueryKey(
  options?: Parameters<(typeof client.admin)['price-lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/price-lists', keyArgs] as const
}

export function getAdminPriceListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['price-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['price-lists']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['price-lists']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['price-lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPriceListsQueryKey>
  >({
    queryKey: getAdminPriceListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['price-lists'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPriceLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['price-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['price-lists']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['price-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPriceListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['price-lists']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPriceListsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminPriceListsMutationKey() {
  return ['admin', '/admin/price-lists', 'POST'] as const
}

export function getPostAdminPriceListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['price-lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['price-lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['price-lists']['post']>[0]
      options?: Parameters<(typeof client.admin)['price-lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPriceListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-lists'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPriceLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['price-lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['price-lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['price-lists']['post']>[0]
          options?: Parameters<(typeof client.admin)['price-lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPriceListsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPriceListsIdQueryKey(
  params: Parameters<(typeof client.admin)['price-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/price-lists/{id}', params, keyArgs] as const
}

export function getAdminPriceListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['price-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPriceListsIdQueryKey>
  >({
    queryKey: getAdminPriceListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['price-lists'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPriceListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['price-lists']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPriceListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPriceListsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminPriceListsIdMutationKey() {
  return ['admin', '/admin/price-lists/{id}', 'POST'] as const
}

export function getPostAdminPriceListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['price-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['price-lists']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPriceListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-lists'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPriceListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['price-lists']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['price-lists']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPriceListsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminPriceListsIdMutationKey() {
  return ['admin', '/admin/price-lists/{id}', 'DELETE'] as const
}

export function getDeleteAdminPriceListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['price-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminPriceListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-lists'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminPriceListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['price-lists']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminPriceListsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPriceListsIdPricesQueryKey(
  params: Parameters<(typeof client.admin)['price-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/price-lists/{id}/prices', params, keyArgs] as const
}

export function getAdminPriceListsIdPricesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['price-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPriceListsIdPricesQueryKey>
  >({
    queryKey: getAdminPriceListsIdPricesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['price-lists'](params).prices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPriceListsIdPrices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['price-lists']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPriceListsIdPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['prices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminPriceListsIdPricesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminPriceListsIdPricesBatchMutationKey() {
  return ['admin', '/admin/price-lists/{id}/prices/batch', 'POST'] as const
}

export function getPostAdminPriceListsIdPricesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['price-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPriceListsIdPricesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-lists'](params).prices.batch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPriceListsIdPricesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['price-lists']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['price-lists']>['prices']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPriceListsIdPricesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPriceListsIdProductsMutationKey() {
  return ['admin', '/admin/price-lists/{id}/products', 'POST'] as const
}

export function getPostAdminPriceListsIdProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['price-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPriceListsIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-lists'](params).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPriceListsIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['price-lists']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['price-lists']>['products']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['price-lists']>['products']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPriceListsIdProductsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPricePreferencesQueryKey(
  options?: Parameters<(typeof client.admin)['price-preferences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/price-preferences', keyArgs] as const
}

export function getAdminPricePreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['price-preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['price-preferences']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['price-preferences']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['price-preferences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPricePreferencesQueryKey>
  >({
    queryKey: getAdminPricePreferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['price-preferences'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPricePreferences<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['price-preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['price-preferences']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['price-preferences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPricePreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['price-preferences']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPricePreferencesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminPricePreferencesMutationKey() {
  return ['admin', '/admin/price-preferences', 'POST'] as const
}

export function getPostAdminPricePreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['price-preferences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['price-preferences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['price-preferences']['post']>[0]
      options?: Parameters<(typeof client.admin)['price-preferences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPricePreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-preferences'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPricePreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['price-preferences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['price-preferences']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['price-preferences']['post']>[0]
          options?: Parameters<(typeof client.admin)['price-preferences']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPricePreferencesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPricePreferencesIdQueryKey(
  params: Parameters<(typeof client.admin)['price-preferences']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/price-preferences/{id}', params, keyArgs] as const
}

export function getAdminPricePreferencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['price-preferences']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPricePreferencesIdQueryKey>
  >({
    queryKey: getAdminPricePreferencesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['price-preferences'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPricePreferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['price-preferences']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPricePreferencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminPricePreferencesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminPricePreferencesIdMutationKey() {
  return ['admin', '/admin/price-preferences/{id}', 'POST'] as const
}

export function getPostAdminPricePreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['price-preferences']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPricePreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-preferences'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPricePreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['price-preferences']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPricePreferencesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminPricePreferencesIdMutationKey() {
  return ['admin', '/admin/price-preferences/{id}', 'DELETE'] as const
}

export function getDeleteAdminPricePreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['price-preferences']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminPricePreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['price-preferences'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminPricePreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['price-preferences']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['price-preferences']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['price-preferences']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminPricePreferencesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductCategoriesQueryKey(
  options?: Parameters<(typeof client.admin)['product-categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-categories', keyArgs] as const
}

export function getAdminProductCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-categories']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['product-categories']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductCategoriesQueryKey>
  >({
    queryKey: getAdminProductCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-categories'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-categories']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['product-categories']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminProductCategoriesMutationKey() {
  return ['admin', '/admin/product-categories', 'POST'] as const
}

export function getPostAdminProductCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-categories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['product-categories']['post']>[0]
      options?: Parameters<(typeof client.admin)['product-categories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-categories'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-categories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-categories']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['product-categories']['post']>[0]
          options?: Parameters<(typeof client.admin)['product-categories']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductCategoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductCategoriesIdQueryKey(
  params: Parameters<(typeof client.admin)['product-categories']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-categories/{id}', params, keyArgs] as const
}

export function getAdminProductCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['product-categories']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductCategoriesIdQueryKey>
  >({
    queryKey: getAdminProductCategoriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-categories'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['product-categories']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductCategoriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminProductCategoriesIdMutationKey() {
  return ['admin', '/admin/product-categories/{id}', 'POST'] as const
}

export function getPostAdminProductCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-categories']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['product-categories']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-categories'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-categories']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['product-categories']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductCategoriesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductCategoriesIdMutationKey() {
  return ['admin', '/admin/product-categories/{id}', 'DELETE'] as const
}

export function getDeleteAdminProductCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-categories']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-categories'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-categories']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-categories']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-categories']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductCategoriesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductCategoriesIdProductsMutationKey() {
  return ['admin', '/admin/product-categories/{id}/products', 'POST'] as const
}

export function getPostAdminProductCategoriesIdProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['product-categories']>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-categories']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['product-categories']>['products']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['product-categories']>['products']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['product-categories']>['products']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductCategoriesIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-categories'](params).products.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductCategoriesIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['product-categories']>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-categories']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['product-categories']>['products']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['product-categories']>['products']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['product-categories']>['products']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductCategoriesIdProductsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductOptionsQueryKey(
  options?: Parameters<(typeof client.admin)['product-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-options', keyArgs] as const
}

export function getAdminProductOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-options']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['product-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductOptionsQueryKey>
  >({
    queryKey: getAdminProductOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-options']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['product-options']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminProductOptionsMutationKey() {
  return ['admin', '/admin/product-options', 'POST'] as const
}

export function getPostAdminProductOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-options']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['product-options']['post']>[0]
      options?: Parameters<(typeof client.admin)['product-options']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-options']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['product-options']['post']>[0]
          options?: Parameters<(typeof client.admin)['product-options']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductOptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductOptionsIdQueryKey(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-options/{id}', params, keyArgs] as const
}

export function getAdminProductOptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductOptionsIdQueryKey>
  >({
    queryKey: getAdminProductOptionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-options'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductOptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductOptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductOptionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminProductOptionsIdMutationKey() {
  return ['admin', '/admin/product-options/{id}', 'POST'] as const
}

export function getPostAdminProductOptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-options']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['product-options']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductOptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-options'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductOptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['product-options']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductOptionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductOptionsIdMutationKey() {
  return ['admin', '/admin/product-options/{id}', 'DELETE'] as const
}

export function getDeleteAdminProductOptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-options']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['product-options']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductOptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-options'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductOptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['product-options']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductOptionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductOptionsIdValuesQueryKey(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-options/{id}/values', params, keyArgs] as const
}

export function getAdminProductOptionsIdValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductOptionsIdValuesQueryKey>
  >({
    queryKey: getAdminProductOptionsIdValuesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-options'](params).values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductOptionsIdValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductOptionsIdValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductOptionsIdValuesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdminProductOptionsIdValuesValueIdQueryKey(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/product-options/{id}/values/{value_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdminProductOptionsIdValuesValueIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductOptionsIdValuesValueIdQueryKey>
  >({
    queryKey: getAdminProductOptionsIdValuesValueIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-options'](params)
        .values(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductOptionsIdValuesValueId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductOptionsIdValuesValueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductOptionsIdValuesValueIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAdminProductOptionsIdValuesValueIdMutationKey() {
  return ['admin', '/admin/product-options/{id}/values/{value_id}', 'POST'] as const
}

export function getPostAdminProductOptionsIdValuesValueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductOptionsIdValuesValueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-options'](params)
        .values(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductOptionsIdValuesValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductOptionsIdValuesValueIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductOptionsIdValuesValueIdMutationKey() {
  return ['admin', '/admin/product-options/{id}/values/{value_id}', 'DELETE'] as const
}

export function getDeleteAdminProductOptionsIdValuesValueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['product-options']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductOptionsIdValuesValueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-options'](params)
        .values(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductOptionsIdValuesValueId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-options']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['product-options']>['values']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['product-options']>['values']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductOptionsIdValuesValueIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductTagsQueryKey(
  options?: Parameters<(typeof client.admin)['product-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-tags', keyArgs] as const
}

export function getAdminProductTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-tags']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['product-tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductTagsQueryKey>
  >({
    queryKey: getAdminProductTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-tags'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-tags']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['product-tags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminProductTagsMutationKey() {
  return ['admin', '/admin/product-tags', 'POST'] as const
}

export function getPostAdminProductTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['product-tags']['post']>[0]
      options?: Parameters<(typeof client.admin)['product-tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-tags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['product-tags']['post']>[0]
          options?: Parameters<(typeof client.admin)['product-tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductTagsIdQueryKey(
  params: Parameters<(typeof client.admin)['product-tags']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-tags/{id}', params, keyArgs] as const
}

export function getAdminProductTagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['product-tags']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductTagsIdQueryKey>
  >({
    queryKey: getAdminProductTagsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-tags'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['product-tags']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductTagsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminProductTagsIdMutationKey() {
  return ['admin', '/admin/product-tags/{id}', 'POST'] as const
}

export function getPostAdminProductTagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['product-tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-tags'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-tags']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['product-tags']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductTagsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductTagsIdMutationKey() {
  return ['admin', '/admin/product-tags/{id}', 'DELETE'] as const
}

export function getDeleteAdminProductTagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-tags'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-tags']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-tags']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductTagsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductTypesQueryKey(
  options?: Parameters<(typeof client.admin)['product-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-types', keyArgs] as const
}

export function getAdminProductTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['product-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductTypesQueryKey>
  >({
    queryKey: getAdminProductTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['product-types']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminProductTypesMutationKey() {
  return ['admin', '/admin/product-types', 'POST'] as const
}

export function getPostAdminProductTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['product-types']['post']>[0]
      options?: Parameters<(typeof client.admin)['product-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['product-types']['post']>[0]
          options?: Parameters<(typeof client.admin)['product-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductTypesIdQueryKey(
  params: Parameters<(typeof client.admin)['product-types']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-types/{id}', params, keyArgs] as const
}

export function getAdminProductTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['product-types']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductTypesIdQueryKey>
  >({
    queryKey: getAdminProductTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['product-types']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminProductTypesIdMutationKey() {
  return ['admin', '/admin/product-types/{id}', 'POST'] as const
}

export function getPostAdminProductTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['product-types']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-types'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-types']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['product-types']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductTypesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductTypesIdMutationKey() {
  return ['admin', '/admin/product-types/{id}', 'DELETE'] as const
}

export function getDeleteAdminProductTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['product-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['product-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['product-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['product-types']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['product-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['product-types']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['product-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductTypesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductVariantsQueryKey(
  options?: Parameters<(typeof client.admin)['product-variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/product-variants', keyArgs] as const
}

export function getAdminProductVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-variants']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['product-variants']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['product-variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductVariantsQueryKey>
  >({
    queryKey: getAdminProductVariantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['product-variants'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductVariants<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['product-variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['product-variants']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['product-variants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['product-variants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductVariantsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminProductsQueryKey(
  options?: Parameters<typeof client.admin.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/products', keyArgs] as const
}

export function getAdminProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductsQueryKey>
  >({
    queryKey: getAdminProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProducts<
  TData = Extract<Awaited<ReturnType<typeof client.admin.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.products.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminProductsMutationKey() {
  return ['admin', '/admin/products', 'POST'] as const
}

export function getPostAdminProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.products.post>[0]
      options?: Parameters<typeof client.admin.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.products.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.products.post>[0]
          options?: Parameters<typeof client.admin.products.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsBatchMutationKey() {
  return ['admin', '/admin/products/batch', 'POST'] as const
}

export function getPostAdminProductsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.products.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.products.batch.post>[0]
      options?: Parameters<typeof client.admin.products.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.products.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.products.batch.post>[0]
          options?: Parameters<typeof client.admin.products.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsExportMutationKey() {
  return ['admin', '/admin/products/export', 'POST'] as const
}

export function getPostAdminProductsExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.products.export.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.products.export.post>[0]
      options?: Parameters<typeof client.admin.products.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsExport<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.products.export.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.admin.products.export.post>[0]
          options?: Parameters<typeof client.admin.products.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsImportMutationKey() {
  return ['admin', '/admin/products/import', 'POST'] as const
}

export function getPostAdminProductsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.products.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.products.import.post>[0]
      options?: Parameters<typeof client.admin.products.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.products.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.products.import.post>[0]
          options?: Parameters<typeof client.admin.products.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsImportTransactionIdConfirmMutationKey() {
  return ['admin', '/admin/products/import/{transaction_id}/confirm', 'POST'] as const
}

export function getPostAdminProductsImportTransactionIdConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products.import>['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products.import>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products.import>['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.products.import>['confirm']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products.import>['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsImportTransactionIdConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products.import(params).confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsImportTransactionIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products.import>['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products.import>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products.import>['confirm']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.products.import>['confirm']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.products.import>['confirm']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsImportTransactionIdConfirmMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsImportsMutationKey() {
  return ['admin', '/admin/products/imports', 'POST'] as const
}

export function getPostAdminProductsImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.products.imports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.products.imports.post>[0]
      options?: Parameters<typeof client.admin.products.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsImports<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.products.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.products.imports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.products.imports.post>[0]
          options?: Parameters<typeof client.admin.products.imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsImportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsImportsTransactionIdConfirmMutationKey() {
  return ['admin', '/admin/products/imports/{transaction_id}/confirm', 'POST'] as const
}

export function getPostAdminProductsImportsTransactionIdConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products.imports>['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products.imports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products.imports>['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.products.imports>['confirm']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products.imports>['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsImportsTransactionIdConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products
        .imports(params)
        .confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsImportsTransactionIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products.imports>['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products.imports>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products.imports>['confirm']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.products.imports>['confirm']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.products.imports>['confirm']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsImportsTransactionIdConfirmMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductsIdQueryKey(
  params: Parameters<typeof client.admin.products>[0],
  options?: Parameters<ReturnType<typeof client.admin.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/products/{id}', params, keyArgs] as const
}

export function getAdminProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.products>[0],
  options?: Parameters<ReturnType<typeof client.admin.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductsIdQueryKey>
  >({
    queryKey: getAdminProductsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.products>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProductsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminProductsIdMutationKey() {
  return ['admin', '/admin/products/{id}', 'POST'] as const
}

export function getPostAdminProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.products>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.products>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.products>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductsIdMutationKey() {
  return ['admin', '/admin/products/{id}', 'DELETE'] as const
}

export function getDeleteAdminProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.products>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.products>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.products>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsIdImagesImageIdVariantsBatchMutationKey() {
  return ['admin', '/admin/products/{id}/images/{image_id}/variants/batch', 'POST'] as const
}

export function getPostAdminProductsIdImagesImageIdVariantsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.products>['images']>['variants']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.products>['images']
          >['variants']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['images']>['variants']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['images']>['variants']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdImagesImageIdVariantsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .images(params2)
        .variants.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdImagesImageIdVariantsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.products>['images']>['variants']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['images']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.products>['images']
              >['variants']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.products>['images']
            >['variants']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.products>['images']
            >['variants']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdImagesImageIdVariantsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductsIdOptionsQueryKey(
  params: Parameters<typeof client.admin.products>[0],
  options?: Parameters<ReturnType<typeof client.admin.products>['options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/products/{id}/options', params, keyArgs] as const
}

export function getAdminProductsIdOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.products>[0],
  options?: Parameters<ReturnType<typeof client.admin.products>['options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductsIdOptionsQueryKey>
  >({
    queryKey: getAdminProductsIdOptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .products(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductsIdOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductsIdOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.products>['options']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductsIdOptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminProductsIdOptionsBatchMutationKey() {
  return ['admin', '/admin/products/{id}/options/batch', 'POST'] as const
}

export function getPostAdminProductsIdOptionsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products>['options']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.products>['options']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products>['options']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdOptionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products(params).options.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdOptionsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products>['options']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['options']['batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.products>['options']['batch']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.products>['options']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdOptionsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductsIdVariantsQueryKey(
  params: Parameters<typeof client.admin.products>[0],
  options?: Parameters<ReturnType<typeof client.admin.products>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/products/{id}/variants', params, keyArgs] as const
}

export function getAdminProductsIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.products>[0],
  options?: Parameters<ReturnType<typeof client.admin.products>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductsIdVariantsQueryKey>
  >({
    queryKey: getAdminProductsIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductsIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductsIdVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.products>['variants']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductsIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminProductsIdVariantsMutationKey() {
  return ['admin', '/admin/products/{id}/variants', 'POST'] as const
}

export function getPostAdminProductsIdVariantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.products>['variants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products>['variants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products(params).variants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.products>['variants']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.products>['variants']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdVariantsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsIdVariantsBatchMutationKey() {
  return ['admin', '/admin/products/{id}/variants/batch', 'POST'] as const
}

export function getPostAdminProductsIdVariantsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products>['variants']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.products>['variants']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.products>['variants']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.products>['variants']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.products(params).variants.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariantsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.products>['variants']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.products>['variants']['batch']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.products>['variants']['batch']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.products>['variants']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdVariantsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsIdVariantsInventoryItemsBatchMutationKey() {
  return ['admin', '/admin/products/{id}/variants/inventory-items/batch', 'POST'] as const
}

export function getPostAdminProductsIdVariantsInventoryItemsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsInventoryItemsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants['inventory-items'].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariantsInventoryItemsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.admin.products
              >['variants']['inventory-items']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.products>['variants']['inventory-items']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdVariantsInventoryItemsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminProductsIdVariantsVariantIdQueryKey(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/products/{id}/variants/{variant_id}', params, params2, keyArgs] as const
}

export function getAdminProductsIdVariantsVariantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProductsIdVariantsVariantIdQueryKey>
  >({
    queryKey: getAdminProductsIdVariantsVariantIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminProductsIdVariantsVariantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminProductsIdVariantsVariantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.admin.products>['variants']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminProductsIdVariantsVariantIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAdminProductsIdVariantsVariantIdMutationKey() {
  return ['admin', '/admin/products/{id}/variants/{variant_id}', 'POST'] as const
}

export function getPostAdminProductsIdVariantsVariantIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsVariantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariantsVariantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.products>['variants']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdVariantsVariantIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductsIdVariantsVariantIdMutationKey() {
  return ['admin', '/admin/products/{id}/variants/{variant_id}', 'DELETE'] as const
}

export function getDeleteAdminProductsIdVariantsVariantIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminProductsIdVariantsVariantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductsIdVariantsVariantId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.products>['variants']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminProductsIdVariantsVariantIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsIdVariantsVariantIdImagesBatchMutationKey() {
  return ['admin', '/admin/products/{id}/variants/{variant_id}/images/batch', 'POST'] as const
}

export function getPostAdminProductsIdVariantsVariantIdImagesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['images']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.products>['variants']
          >['images']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['images']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['images']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsVariantIdImagesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        .images.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariantsVariantIdImagesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['images']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.products>['variants']
              >['images']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.products>['variants']
            >['images']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.products>['variants']
            >['images']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdVariantsVariantIdImagesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsIdVariantsVariantIdInventoryItemsMutationKey() {
  return ['admin', '/admin/products/{id}/variants/{variant_id}/inventory-items', 'POST'] as const
}

export function getPostAdminProductsIdVariantsVariantIdInventoryItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.admin.products>['variants']
          >['inventory-items']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsVariantIdInventoryItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        ['inventory-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariantsVariantIdInventoryItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.admin.products>['variants']
              >['inventory-items']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.products>['variants']
            >['inventory-items']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.admin.products>['variants']
            >['inventory-items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminProductsIdVariantsVariantIdInventoryItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationKey() {
  return [
    'admin',
    '/admin/products/{id}/variants/{variant_id}/inventory-items/{inventory_item_id}',
    'POST',
  ] as const
}

export function getPostAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        ['inventory-items'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationKey() {
  return [
    'admin',
    '/admin/products/{id}/variants/{variant_id}/inventory-items/{inventory_item_id}',
    'DELETE',
  ] as const
}

export function getDeleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.products>[0],
  params2: Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .products(params)
        .variants(params2)
        ['inventory-items'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.products>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.products>['variants']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.products>['variants']>['inventory-items']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPromotionsQueryKey(
  options?: Parameters<typeof client.admin.promotions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/promotions', keyArgs] as const
}

export function getAdminPromotionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.promotions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.promotions.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.promotions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.promotions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPromotionsQueryKey>
  >({
    queryKey: getAdminPromotionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.promotions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPromotions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.promotions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.promotions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.promotions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPromotionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.promotions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPromotionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminPromotionsMutationKey() {
  return ['admin', '/admin/promotions', 'POST'] as const
}

export function getPostAdminPromotionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.promotions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.promotions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.promotions.post>[0]
      options?: Parameters<typeof client.admin.promotions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPromotions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.promotions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.promotions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.promotions.post>[0]
          options?: Parameters<typeof client.admin.promotions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPromotionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPromotionsRuleAttributeOptionsRuleTypeQueryKey(
  params: Parameters<(typeof client.admin.promotions)['rule-attribute-options']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/promotions/rule-attribute-options/{rule_type}', params, keyArgs] as const
}

export function getAdminPromotionsRuleAttributeOptionsRuleTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin.promotions)['rule-attribute-options']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPromotionsRuleAttributeOptionsRuleTypeQueryKey>
  >({
    queryKey: getAdminPromotionsRuleAttributeOptionsRuleTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.promotions['rule-attribute-options'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPromotionsRuleAttributeOptionsRuleType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin.promotions)['rule-attribute-options']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPromotionsRuleAttributeOptionsRuleTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.admin.promotions)['rule-attribute-options']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminPromotionsRuleAttributeOptionsRuleTypeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdQueryKey(
  params: Parameters<(typeof client.admin.promotions)['rule-value-options']>[0],
  params2: Parameters<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/promotions/rule-value-options/{rule_type}/{rule_attribute_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin.promotions)['rule-value-options']>[0],
  params2: Parameters<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdQueryKey>
  >({
    queryKey: getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.promotions['rule-value-options'](params)(
        params2,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin.promotions)['rule-value-options']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.admin.promotions)['rule-value-options']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAdminPromotionsIdQueryKey(
  params: Parameters<typeof client.admin.promotions>[0],
  options?: Parameters<ReturnType<typeof client.admin.promotions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/promotions/{id}', params, keyArgs] as const
}

export function getAdminPromotionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.promotions>[0],
  options?: Parameters<ReturnType<typeof client.admin.promotions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPromotionsIdQueryKey>
  >({
    queryKey: getAdminPromotionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .promotions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPromotionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPromotionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.promotions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPromotionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminPromotionsIdMutationKey() {
  return ['admin', '/admin/promotions/{id}', 'POST'] as const
}

export function getPostAdminPromotionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.promotions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.promotions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.promotions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPromotionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.promotions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPromotionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.promotions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.promotions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPromotionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminPromotionsIdMutationKey() {
  return ['admin', '/admin/promotions/{id}', 'DELETE'] as const
}

export function getDeleteAdminPromotionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.promotions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.promotions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.promotions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminPromotionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.promotions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminPromotionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.promotions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.promotions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminPromotionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPromotionsIdBuyRulesBatchMutationKey() {
  return ['admin', '/admin/promotions/{id}/buy-rules/batch', 'POST'] as const
}

export function getPostAdminPromotionsIdBuyRulesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.promotions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPromotionsIdBuyRulesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .promotions(params)
        ['buy-rules'].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPromotionsIdBuyRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.promotions>['buy-rules']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPromotionsIdBuyRulesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPromotionsIdRulesBatchMutationKey() {
  return ['admin', '/admin/promotions/{id}/rules/batch', 'POST'] as const
}

export function getPostAdminPromotionsIdRulesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.promotions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPromotionsIdRulesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.promotions(params).rules.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPromotionsIdRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.promotions>['rules']['batch']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.promotions>['rules']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPromotionsIdRulesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPromotionsIdTargetRulesBatchMutationKey() {
  return ['admin', '/admin/promotions/{id}/target-rules/batch', 'POST'] as const
}

export function getPostAdminPromotionsIdTargetRulesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.promotions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPromotionsIdTargetRulesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .promotions(params)
        ['target-rules'].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPromotionsIdTargetRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.promotions>['target-rules']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPromotionsIdTargetRulesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPromotionsIdRuleTypeQueryKey(
  params: Parameters<typeof client.admin.promotions>[0],
  params2: Parameters<ReturnType<typeof client.admin.promotions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/promotions/{id}/{rule_type}', params, params2, keyArgs] as const
}

export function getAdminPromotionsIdRuleTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.promotions>[0],
  params2: Parameters<ReturnType<typeof client.admin.promotions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPromotionsIdRuleTypeQueryKey>
  >({
    queryKey: getAdminPromotionsIdRuleTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .promotions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPromotionsIdRuleType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.promotions>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.promotions>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPromotionsIdRuleTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.admin.promotions>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminPromotionsIdRuleTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAdminPropertyLabelsQueryKey(
  options?: Parameters<(typeof client.admin)['property-labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/property-labels', keyArgs] as const
}

export function getAdminPropertyLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['property-labels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['property-labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPropertyLabelsQueryKey>
  >({
    queryKey: getAdminPropertyLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['property-labels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPropertyLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['property-labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPropertyLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['property-labels']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminPropertyLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminPropertyLabelsMutationKey() {
  return ['admin', '/admin/property-labels', 'POST'] as const
}

export function getPostAdminPropertyLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['property-labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['property-labels']['post']>[0]
      options?: Parameters<(typeof client.admin)['property-labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPropertyLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['property-labels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPropertyLabels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['property-labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['property-labels']['post']>[0]
          options?: Parameters<(typeof client.admin)['property-labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPropertyLabelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminPropertyLabelsBatchMutationKey() {
  return ['admin', '/admin/property-labels/batch', 'POST'] as const
}

export function getPostAdminPropertyLabelsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['property-labels']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['property-labels']['batch']['post']>[0]
      options?: Parameters<(typeof client.admin)['property-labels']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPropertyLabelsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['property-labels'].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPropertyLabelsBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['property-labels']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['property-labels']['batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['property-labels']['batch']['post']>[0]
          options?: Parameters<(typeof client.admin)['property-labels']['batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPropertyLabelsBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminPropertyLabelsIdQueryKey(
  params: Parameters<(typeof client.admin)['property-labels']>[0],
) {
  return ['admin', '/admin/property-labels/{id}', params] as const
}

export function getAdminPropertyLabelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['property-labels']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminPropertyLabelsIdQueryKey>
  >({
    queryKey: getAdminPropertyLabelsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['property-labels'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminPropertyLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['property-labels']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminPropertyLabelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminPropertyLabelsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminPropertyLabelsIdMutationKey() {
  return ['admin', '/admin/property-labels/{id}', 'POST'] as const
}

export function getPostAdminPropertyLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['property-labels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['property-labels']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPropertyLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['property-labels'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminPropertyLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['property-labels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['property-labels']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminPropertyLabelsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminPropertyLabelsIdMutationKey() {
  return ['admin', '/admin/property-labels/{id}', 'DELETE'] as const
}

export function getDeleteAdminPropertyLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['property-labels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminPropertyLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['property-labels'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminPropertyLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['property-labels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['property-labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['property-labels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminPropertyLabelsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRefundReasonsQueryKey(
  options?: Parameters<(typeof client.admin)['refund-reasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/refund-reasons', keyArgs] as const
}

export function getAdminRefundReasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['refund-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['refund-reasons']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['refund-reasons']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['refund-reasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRefundReasonsQueryKey>
  >({
    queryKey: getAdminRefundReasonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['refund-reasons'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRefundReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['refund-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['refund-reasons']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['refund-reasons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRefundReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['refund-reasons']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminRefundReasonsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminRefundReasonsMutationKey() {
  return ['admin', '/admin/refund-reasons', 'POST'] as const
}

export function getPostAdminRefundReasonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['refund-reasons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['refund-reasons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['refund-reasons']['post']>[0]
      options?: Parameters<(typeof client.admin)['refund-reasons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRefundReasonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['refund-reasons'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRefundReasons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['refund-reasons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['refund-reasons']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['refund-reasons']['post']>[0]
          options?: Parameters<(typeof client.admin)['refund-reasons']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRefundReasonsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRefundReasonsIdQueryKey(
  params: Parameters<(typeof client.admin)['refund-reasons']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/refund-reasons/{id}', params, keyArgs] as const
}

export function getAdminRefundReasonsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['refund-reasons']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRefundReasonsIdQueryKey>
  >({
    queryKey: getAdminRefundReasonsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['refund-reasons'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRefundReasonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['refund-reasons']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRefundReasonsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminRefundReasonsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminRefundReasonsIdMutationKey() {
  return ['admin', '/admin/refund-reasons/{id}', 'POST'] as const
}

export function getPostAdminRefundReasonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['refund-reasons']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRefundReasonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['refund-reasons'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRefundReasonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['refund-reasons']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRefundReasonsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminRefundReasonsIdMutationKey() {
  return ['admin', '/admin/refund-reasons/{id}', 'DELETE'] as const
}

export function getDeleteAdminRefundReasonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['refund-reasons']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRefundReasonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['refund-reasons'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminRefundReasonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['refund-reasons']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['refund-reasons']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminRefundReasonsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRegionsQueryKey(options?: Parameters<typeof client.admin.regions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/regions', keyArgs] as const
}

export function getAdminRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRegionsQueryKey>
  >({
    queryKey: getAdminRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRegions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.regions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.regions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminRegionsMutationKey() {
  return ['admin', '/admin/regions', 'POST'] as const
}

export function getPostAdminRegionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.regions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.regions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.regions.post>[0]
      options?: Parameters<typeof client.admin.regions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.regions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.regions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.regions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.regions.post>[0]
          options?: Parameters<typeof client.admin.regions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRegionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminRegionsIdQueryKey(
  params: Parameters<typeof client.admin.regions>[0],
  options?: Parameters<ReturnType<typeof client.admin.regions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/regions/{id}', params, keyArgs] as const
}

export function getAdminRegionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.regions>[0],
  options?: Parameters<ReturnType<typeof client.admin.regions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.regions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRegionsIdQueryKey>
  >({
    queryKey: getAdminRegionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .regions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.regions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRegionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.regions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminRegionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminRegionsIdMutationKey() {
  return ['admin', '/admin/regions/{id}', 'POST'] as const
}

export function getPostAdminRegionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.regions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.regions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.regions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.regions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.regions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.regions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.regions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.regions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.regions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRegionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminRegionsIdMutationKey() {
  return ['admin', '/admin/regions/{id}', 'DELETE'] as const
}

export function getDeleteAdminRegionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.regions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.regions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.regions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.regions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.regions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.regions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.regions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.regions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.regions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.regions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminRegionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminReservationsQueryKey(
  options?: Parameters<typeof client.admin.reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/reservations', keyArgs] as const
}

export function getAdminReservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.reservations.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.reservations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.reservations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminReservationsQueryKey>
  >({
    queryKey: getAdminReservationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.reservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminReservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.reservations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.reservations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminReservationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminReservationsMutationKey() {
  return ['admin', '/admin/reservations', 'POST'] as const
}

export function getPostAdminReservationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.reservations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.reservations.post>[0]
      options?: Parameters<typeof client.admin.reservations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.reservations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.reservations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.reservations.post>[0]
          options?: Parameters<typeof client.admin.reservations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReservationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminReservationsIdQueryKey(
  params: Parameters<typeof client.admin.reservations>[0],
  options?: Parameters<ReturnType<typeof client.admin.reservations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/reservations/{id}', params, keyArgs] as const
}

export function getAdminReservationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.reservations>[0],
  options?: Parameters<ReturnType<typeof client.admin.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminReservationsIdQueryKey>
  >({
    queryKey: getAdminReservationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .reservations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminReservationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.reservations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.reservations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminReservationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminReservationsIdMutationKey() {
  return ['admin', '/admin/reservations/{id}', 'POST'] as const
}

export function getPostAdminReservationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.reservations>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.reservations>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReservationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.reservations(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReservationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.reservations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.reservations>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.reservations>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReservationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReservationsIdMutationKey() {
  return ['admin', '/admin/reservations/{id}', 'DELETE'] as const
}

export function getDeleteAdminReservationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.reservations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.reservations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReservationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.reservations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReservationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.reservations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.reservations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.reservations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.reservations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReservationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminReturnReasonsQueryKey(
  options?: Parameters<(typeof client.admin)['return-reasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/return-reasons', keyArgs] as const
}

export function getAdminReturnReasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['return-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['return-reasons']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['return-reasons']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['return-reasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminReturnReasonsQueryKey>
  >({
    queryKey: getAdminReturnReasonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['return-reasons'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminReturnReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['return-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['return-reasons']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['return-reasons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminReturnReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['return-reasons']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminReturnReasonsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminReturnReasonsMutationKey() {
  return ['admin', '/admin/return-reasons', 'POST'] as const
}

export function getPostAdminReturnReasonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['return-reasons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['return-reasons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['return-reasons']['post']>[0]
      options?: Parameters<(typeof client.admin)['return-reasons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnReasonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['return-reasons'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnReasons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['return-reasons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['return-reasons']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['return-reasons']['post']>[0]
          options?: Parameters<(typeof client.admin)['return-reasons']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnReasonsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminReturnReasonsIdQueryKey(
  params: Parameters<(typeof client.admin)['return-reasons']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/return-reasons/{id}', params, keyArgs] as const
}

export function getAdminReturnReasonsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['return-reasons']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminReturnReasonsIdQueryKey>
  >({
    queryKey: getAdminReturnReasonsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['return-reasons'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminReturnReasonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['return-reasons']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminReturnReasonsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminReturnReasonsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminReturnReasonsIdMutationKey() {
  return ['admin', '/admin/return-reasons/{id}', 'POST'] as const
}

export function getPostAdminReturnReasonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['return-reasons']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnReasonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['return-reasons'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnReasonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['return-reasons']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnReasonsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnReasonsIdMutationKey() {
  return ['admin', '/admin/return-reasons/{id}', 'DELETE'] as const
}

export function getDeleteAdminReturnReasonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['return-reasons']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnReasonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['return-reasons'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnReasonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['return-reasons']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['return-reasons']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['return-reasons']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnReasonsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminReturnsQueryKey(options?: Parameters<typeof client.admin.returns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/returns', keyArgs] as const
}

export function getAdminReturnsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.returns.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.returns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.returns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminReturnsQueryKey>
  >({
    queryKey: getAdminReturnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.returns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminReturns<
  TData = Extract<Awaited<ReturnType<typeof client.admin.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.returns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.returns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminReturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.returns.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminReturnsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminReturnsMutationKey() {
  return ['admin', '/admin/returns', 'POST'] as const
}

export function getPostAdminReturnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.returns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.returns.post>[0]
      options?: Parameters<typeof client.admin.returns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.returns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.returns.post>[0]
          options?: Parameters<typeof client.admin.returns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminReturnsIdQueryKey(
  params: Parameters<typeof client.admin.returns>[0],
  options?: Parameters<ReturnType<typeof client.admin.returns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/returns/{id}', params, keyArgs] as const
}

export function getAdminReturnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.returns>[0],
  options?: Parameters<ReturnType<typeof client.admin.returns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminReturnsIdQueryKey>
  >({
    queryKey: getAdminReturnsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .returns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminReturnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminReturnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.returns>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminReturnsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminReturnsIdMutationKey() {
  return ['admin', '/admin/returns/{id}', 'POST'] as const
}

export function getPostAdminReturnsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdCancelMutationKey() {
  return ['admin', '/admin/returns/{id}/cancel', 'POST'] as const
}

export function getPostAdminReturnsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdDismissItemsMutationKey() {
  return ['admin', '/admin/returns/{id}/dismiss-items', 'POST'] as const
}

export function getPostAdminReturnsIdDismissItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdDismissItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['dismiss-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdDismissItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdDismissItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdDismissItemsActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/dismiss-items/{action_id}', 'POST'] as const
}

export function getPostAdminReturnsIdDismissItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdDismissItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['dismiss-items'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdDismissItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdDismissItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnsIdDismissItemsActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/dismiss-items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminReturnsIdDismissItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnsIdDismissItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['dismiss-items'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnsIdDismissItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['dismiss-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['dismiss-items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnsIdDismissItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdReceiveMutationKey() {
  return ['admin', '/admin/returns/{id}/receive', 'POST'] as const
}

export function getPostAdminReturnsIdReceiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['receive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['receive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdReceiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).receive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdReceive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['receive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['receive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdReceiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnsIdReceiveMutationKey() {
  return ['admin', '/admin/returns/{id}/receive', 'DELETE'] as const
}

export function getDeleteAdminReturnsIdReceiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.returns>['receive']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['receive']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnsIdReceiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).receive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnsIdReceive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.returns>['receive']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['receive']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnsIdReceiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdReceiveItemsMutationKey() {
  return ['admin', '/admin/returns/{id}/receive-items', 'POST'] as const
}

export function getPostAdminReturnsIdReceiveItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['receive-items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['receive-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdReceiveItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['receive-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdReceiveItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['receive-items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['receive-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdReceiveItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdReceiveItemsActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/receive-items/{action_id}', 'POST'] as const
}

export function getPostAdminReturnsIdReceiveItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['receive-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdReceiveItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['receive-items'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdReceiveItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['receive-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdReceiveItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnsIdReceiveItemsActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/receive-items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminReturnsIdReceiveItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['receive-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnsIdReceiveItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['receive-items'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnsIdReceiveItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['receive-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['receive-items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnsIdReceiveItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdReceiveConfirmMutationKey() {
  return ['admin', '/admin/returns/{id}/receive/confirm', 'POST'] as const
}

export function getPostAdminReturnsIdReceiveConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdReceiveConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).receive.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdReceiveConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['receive']['confirm']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.returns>['receive']['confirm']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdReceiveConfirmMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdRequestMutationKey() {
  return ['admin', '/admin/returns/{id}/request', 'POST'] as const
}

export function getPostAdminReturnsIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['request']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['request']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdRequestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnsIdRequestMutationKey() {
  return ['admin', '/admin/returns/{id}/request', 'DELETE'] as const
}

export function getDeleteAdminReturnsIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.returns>['request']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['request']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnsIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.returns(params).request.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnsIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.returns>['request']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['request']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnsIdRequestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdRequestItemsMutationKey() {
  return ['admin', '/admin/returns/{id}/request-items', 'POST'] as const
}

export function getPostAdminReturnsIdRequestItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['request-items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['request-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdRequestItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['request-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdRequestItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['request-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['request-items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.returns>['request-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdRequestItemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdRequestItemsActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/request-items/{action_id}', 'POST'] as const
}

export function getPostAdminReturnsIdRequestItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['request-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdRequestItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['request-items'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdRequestItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['request-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdRequestItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnsIdRequestItemsActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/request-items/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminReturnsIdRequestItemsActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['request-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnsIdRequestItemsActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['request-items'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnsIdRequestItemsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['request-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['request-items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnsIdRequestItemsActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdShippingMethodMutationKey() {
  return ['admin', '/admin/returns/{id}/shipping-method', 'POST'] as const
}

export function getPostAdminReturnsIdShippingMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.returns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.returns>['shipping-method']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.returns>['shipping-method']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdShippingMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['shipping-method'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdShippingMethod<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.returns>['shipping-method']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.returns>['shipping-method']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdShippingMethodMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminReturnsIdShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/shipping-method/{action_id}', 'POST'] as const
}

export function getPostAdminReturnsIdShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReturnsIdShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['shipping-method'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminReturnsIdShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['shipping-method']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminReturnsIdShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminReturnsIdShippingMethodActionIdMutationKey() {
  return ['admin', '/admin/returns/{id}/shipping-method/{action_id}', 'DELETE'] as const
}

export function getDeleteAdminReturnsIdShippingMethodActionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.returns>[0],
  params2: Parameters<ReturnType<typeof client.admin.returns>['shipping-method']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminReturnsIdShippingMethodActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .returns(params)
        ['shipping-method'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminReturnsIdShippingMethodActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.returns>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.returns>['shipping-method']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.returns>['shipping-method']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminReturnsIdShippingMethodActionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminSalesChannelsQueryKey(
  options?: Parameters<(typeof client.admin)['sales-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/sales-channels', keyArgs] as const
}

export function getAdminSalesChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['sales-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['sales-channels']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['sales-channels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['sales-channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSalesChannelsQueryKey>
  >({
    queryKey: getAdminSalesChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['sales-channels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminSalesChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['sales-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['sales-channels']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['sales-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSalesChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['sales-channels']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSalesChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminSalesChannelsMutationKey() {
  return ['admin', '/admin/sales-channels', 'POST'] as const
}

export function getPostAdminSalesChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['sales-channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['sales-channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['sales-channels']['post']>[0]
      options?: Parameters<(typeof client.admin)['sales-channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSalesChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['sales-channels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminSalesChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['sales-channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['sales-channels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['sales-channels']['post']>[0]
          options?: Parameters<(typeof client.admin)['sales-channels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminSalesChannelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminSalesChannelsIdQueryKey(
  params: Parameters<(typeof client.admin)['sales-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/sales-channels/{id}', params, keyArgs] as const
}

export function getAdminSalesChannelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['sales-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSalesChannelsIdQueryKey>
  >({
    queryKey: getAdminSalesChannelsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['sales-channels'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminSalesChannelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['sales-channels']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSalesChannelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminSalesChannelsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminSalesChannelsIdMutationKey() {
  return ['admin', '/admin/sales-channels/{id}', 'POST'] as const
}

export function getPostAdminSalesChannelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['sales-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSalesChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['sales-channels'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminSalesChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['sales-channels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminSalesChannelsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminSalesChannelsIdMutationKey() {
  return ['admin', '/admin/sales-channels/{id}', 'DELETE'] as const
}

export function getDeleteAdminSalesChannelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['sales-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminSalesChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['sales-channels'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminSalesChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['sales-channels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminSalesChannelsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminSalesChannelsIdProductsMutationKey() {
  return ['admin', '/admin/sales-channels/{id}/products', 'POST'] as const
}

export function getPostAdminSalesChannelsIdProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['sales-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['sales-channels']>['products']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['sales-channels']>['products']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSalesChannelsIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['sales-channels'](params).products.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminSalesChannelsIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['sales-channels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['sales-channels']>['products']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['sales-channels']>['products']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['sales-channels']>['products']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminSalesChannelsIdProductsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminSearchQueryKey(options?: Parameters<typeof client.admin.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/search', keyArgs] as const
}

export function getAdminSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.search.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSearchQueryKey>
  >({
    queryKey: getAdminSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminSearch<
  TData = Extract<Awaited<ReturnType<typeof client.admin.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminSearchIndexesQueryKey() {
  return ['admin', '/admin/search-indexes'] as const
}

export function getAdminSearchIndexesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['search-indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['search-indexes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['search-indexes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['search-indexes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSearchIndexesQueryKey>
  >({
    queryKey: getAdminSearchIndexesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['search-indexes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminSearchIndexes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['search-indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['search-indexes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['search-indexes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSearchIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['search-indexes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSearchIndexesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteAdminSearchIndexesIdMutationKey() {
  return ['admin', '/admin/search-indexes/{id}', 'DELETE'] as const
}

export function getDeleteAdminSearchIndexesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['search-indexes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['search-indexes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminSearchIndexesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['search-indexes'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminSearchIndexesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['search-indexes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['search-indexes']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['search-indexes']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminSearchIndexesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminSearchIndexesIdReindexMutationKey() {
  return ['admin', '/admin/search-indexes/{id}/reindex', 'POST'] as const
}

export function getPostAdminSearchIndexesIdReindexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSearchIndexesIdReindexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['search-indexes'](params).reindex.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminSearchIndexesIdReindex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['search-indexes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['search-indexes']>['reindex']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminSearchIndexesIdReindexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminShippingOptionTypesQueryKey(
  options?: Parameters<(typeof client.admin)['shipping-option-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/shipping-option-types', keyArgs] as const
}

export function getAdminShippingOptionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['shipping-option-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminShippingOptionTypesQueryKey>
  >({
    queryKey: getAdminShippingOptionTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['shipping-option-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminShippingOptionTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminShippingOptionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['shipping-option-types']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminShippingOptionTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminShippingOptionTypesMutationKey() {
  return ['admin', '/admin/shipping-option-types', 'POST'] as const
}

export function getPostAdminShippingOptionTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['shipping-option-types']['post']>[0]
      options?: Parameters<(typeof client.admin)['shipping-option-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingOptionTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-option-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingOptionTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['shipping-option-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['shipping-option-types']['post']>[0]
          options?: Parameters<(typeof client.admin)['shipping-option-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingOptionTypesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminShippingOptionTypesIdQueryKey(
  params: Parameters<(typeof client.admin)['shipping-option-types']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/shipping-option-types/{id}', params, keyArgs] as const
}

export function getAdminShippingOptionTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['shipping-option-types']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminShippingOptionTypesIdQueryKey>
  >({
    queryKey: getAdminShippingOptionTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['shipping-option-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminShippingOptionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['shipping-option-types']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminShippingOptionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminShippingOptionTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminShippingOptionTypesIdMutationKey() {
  return ['admin', '/admin/shipping-option-types/{id}', 'POST'] as const
}

export function getPostAdminShippingOptionTypesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-option-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingOptionTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-option-types'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingOptionTypesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-option-types']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['shipping-option-types']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingOptionTypesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminShippingOptionTypesIdMutationKey() {
  return ['admin', '/admin/shipping-option-types/{id}', 'DELETE'] as const
}

export function getDeleteAdminShippingOptionTypesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-option-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminShippingOptionTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-option-types'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminShippingOptionTypesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-option-types']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['shipping-option-types']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['shipping-option-types']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminShippingOptionTypesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminShippingOptionsQueryKey(
  options?: Parameters<(typeof client.admin)['shipping-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/shipping-options', keyArgs] as const
}

export function getAdminShippingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-options']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['shipping-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['shipping-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminShippingOptionsQueryKey>
  >({
    queryKey: getAdminShippingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['shipping-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminShippingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-options']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['shipping-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminShippingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['shipping-options']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminShippingOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminShippingOptionsMutationKey() {
  return ['admin', '/admin/shipping-options', 'POST'] as const
}

export function getPostAdminShippingOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['shipping-options']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['shipping-options']['post']>[0]
      options?: Parameters<(typeof client.admin)['shipping-options']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['shipping-options']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['shipping-options']['post']>[0]
          options?: Parameters<(typeof client.admin)['shipping-options']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingOptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminShippingOptionsIdQueryKey(
  params: Parameters<(typeof client.admin)['shipping-options']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/shipping-options/{id}', params, keyArgs] as const
}

export function getAdminShippingOptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['shipping-options']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminShippingOptionsIdQueryKey>
  >({
    queryKey: getAdminShippingOptionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['shipping-options'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminShippingOptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['shipping-options']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminShippingOptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminShippingOptionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminShippingOptionsIdMutationKey() {
  return ['admin', '/admin/shipping-options/{id}', 'POST'] as const
}

export function getPostAdminShippingOptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-options']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingOptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-options'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingOptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingOptionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminShippingOptionsIdMutationKey() {
  return ['admin', '/admin/shipping-options/{id}', 'DELETE'] as const
}

export function getDeleteAdminShippingOptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-options']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminShippingOptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-options'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminShippingOptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['shipping-options']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminShippingOptionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminShippingOptionsIdRulesBatchMutationKey() {
  return ['admin', '/admin/shipping-options/{id}/rules/batch', 'POST'] as const
}

export function getPostAdminShippingOptionsIdRulesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-options']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingOptionsIdRulesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-options'](params).rules.batch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingOptionsIdRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['shipping-options']>['rules']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingOptionsIdRulesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminShippingProfilesQueryKey(
  options?: Parameters<(typeof client.admin)['shipping-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/shipping-profiles', keyArgs] as const
}

export function getAdminShippingProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['shipping-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminShippingProfilesQueryKey>
  >({
    queryKey: getAdminShippingProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['shipping-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminShippingProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminShippingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['shipping-profiles']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminShippingProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminShippingProfilesMutationKey() {
  return ['admin', '/admin/shipping-profiles', 'POST'] as const
}

export function getPostAdminShippingProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['shipping-profiles']['post']>[0]
      options?: Parameters<(typeof client.admin)['shipping-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['shipping-profiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['shipping-profiles']['post']>[0]
          options?: Parameters<(typeof client.admin)['shipping-profiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminShippingProfilesIdQueryKey(
  params: Parameters<(typeof client.admin)['shipping-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/shipping-profiles/{id}', params, keyArgs] as const
}

export function getAdminShippingProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['shipping-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminShippingProfilesIdQueryKey>
  >({
    queryKey: getAdminShippingProfilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['shipping-profiles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminShippingProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['shipping-profiles']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminShippingProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminShippingProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminShippingProfilesIdMutationKey() {
  return ['admin', '/admin/shipping-profiles/{id}', 'POST'] as const
}

export function getPostAdminShippingProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShippingProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-profiles'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminShippingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminShippingProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminShippingProfilesIdMutationKey() {
  return ['admin', '/admin/shipping-profiles/{id}', 'DELETE'] as const
}

export function getDeleteAdminShippingProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['shipping-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminShippingProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['shipping-profiles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminShippingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['shipping-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['shipping-profiles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminShippingProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminStockLocationsQueryKey(
  options?: Parameters<(typeof client.admin)['stock-locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/stock-locations', keyArgs] as const
}

export function getAdminStockLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['stock-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['stock-locations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['stock-locations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['stock-locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStockLocationsQueryKey>
  >({
    queryKey: getAdminStockLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['stock-locations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStockLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['stock-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['stock-locations']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['stock-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStockLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['stock-locations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminStockLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminStockLocationsMutationKey() {
  return ['admin', '/admin/stock-locations', 'POST'] as const
}

export function getPostAdminStockLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['stock-locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['stock-locations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['stock-locations']['post']>[0]
      options?: Parameters<(typeof client.admin)['stock-locations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStockLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['stock-locations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStockLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['stock-locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['stock-locations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['stock-locations']['post']>[0]
          options?: Parameters<(typeof client.admin)['stock-locations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStockLocationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminStockLocationsIdQueryKey(
  params: Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/stock-locations/{id}', params, keyArgs] as const
}

export function getAdminStockLocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStockLocationsIdQueryKey>
  >({
    queryKey: getAdminStockLocationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['stock-locations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStockLocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStockLocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminStockLocationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminStockLocationsIdMutationKey() {
  return ['admin', '/admin/stock-locations/{id}', 'POST'] as const
}

export function getPostAdminStockLocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['stock-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStockLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['stock-locations'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStockLocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStockLocationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminStockLocationsIdMutationKey() {
  return ['admin', '/admin/stock-locations/{id}', 'DELETE'] as const
}

export function getDeleteAdminStockLocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['stock-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminStockLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['stock-locations'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminStockLocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['stock-locations']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminStockLocationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminStockLocationsIdFulfillmentProvidersMutationKey() {
  return ['admin', '/admin/stock-locations/{id}/fulfillment-providers', 'POST'] as const
}

export function getPostAdminStockLocationsIdFulfillmentProvidersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['stock-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStockLocationsIdFulfillmentProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['stock-locations'](params)[
        'fulfillment-providers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStockLocationsIdFulfillmentProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-providers']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStockLocationsIdFulfillmentProvidersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminStockLocationsIdFulfillmentSetsMutationKey() {
  return ['admin', '/admin/stock-locations/{id}/fulfillment-sets', 'POST'] as const
}

export function getPostAdminStockLocationsIdFulfillmentSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['stock-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStockLocationsIdFulfillmentSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['stock-locations'](params)[
        'fulfillment-sets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStockLocationsIdFulfillmentSets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['stock-locations']>['fulfillment-sets']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStockLocationsIdFulfillmentSetsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminStockLocationsIdSalesChannelsMutationKey() {
  return ['admin', '/admin/stock-locations/{id}/sales-channels', 'POST'] as const
}

export function getPostAdminStockLocationsIdSalesChannelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['stock-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStockLocationsIdSalesChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['stock-locations'](params)['sales-channels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStockLocationsIdSalesChannels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['stock-locations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['stock-locations']>['sales-channels']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStockLocationsIdSalesChannelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminStoreCreditAccountsQueryKey(
  options?: Parameters<(typeof client.admin)['store-credit-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/store-credit-accounts', keyArgs] as const
}

export function getAdminStoreCreditAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['store-credit-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStoreCreditAccountsQueryKey>
  >({
    queryKey: getAdminStoreCreditAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['store-credit-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStoreCreditAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStoreCreditAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['store-credit-accounts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminStoreCreditAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminStoreCreditAccountsMutationKey() {
  return ['admin', '/admin/store-credit-accounts', 'POST'] as const
}

export function getPostAdminStoreCreditAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['store-credit-accounts']['post']>[0]
      options?: Parameters<(typeof client.admin)['store-credit-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStoreCreditAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['store-credit-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStoreCreditAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['store-credit-accounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['store-credit-accounts']['post']>[0]
          options?: Parameters<(typeof client.admin)['store-credit-accounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStoreCreditAccountsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminStoreCreditAccountsIdQueryKey(
  params: Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/store-credit-accounts/{id}', params, keyArgs] as const
}

export function getAdminStoreCreditAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStoreCreditAccountsIdQueryKey>
  >({
    queryKey: getAdminStoreCreditAccountsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['store-credit-accounts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStoreCreditAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStoreCreditAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['store-credit-accounts']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminStoreCreditAccountsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminStoreCreditAccountsIdCreditMutationKey() {
  return ['admin', '/admin/store-credit-accounts/{id}/credit', 'POST'] as const
}

export function getPostAdminStoreCreditAccountsIdCreditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['store-credit-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStoreCreditAccountsIdCreditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['store-credit-accounts'](params).credit.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStoreCreditAccountsIdCredit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['store-credit-accounts']>['credit']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStoreCreditAccountsIdCreditMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminStoreCreditAccountsIdDebitMutationKey() {
  return ['admin', '/admin/store-credit-accounts/{id}/debit', 'POST'] as const
}

export function getPostAdminStoreCreditAccountsIdDebitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['store-credit-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStoreCreditAccountsIdDebitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['store-credit-accounts'](params).debit.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStoreCreditAccountsIdDebit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['store-credit-accounts']>['debit']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStoreCreditAccountsIdDebitMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminStoreCreditAccountsIdTransactionsQueryKey(
  params: Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/store-credit-accounts/{id}/transactions', params, keyArgs] as const
}

export function getAdminStoreCreditAccountsIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStoreCreditAccountsIdTransactionsQueryKey>
  >({
    queryKey: getAdminStoreCreditAccountsIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['store-credit-accounts'](params).transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStoreCreditAccountsIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['store-credit-accounts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStoreCreditAccountsIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.admin)['store-credit-accounts']>['transactions']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminStoreCreditAccountsIdTransactionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAdminStoresQueryKey(options?: Parameters<typeof client.admin.stores.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/stores', keyArgs] as const
}

export function getAdminStoresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.stores.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.stores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.stores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStoresQueryKey>
  >({
    queryKey: getAdminStoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStores<
  TData = Extract<Awaited<ReturnType<typeof client.admin.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.stores.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.stores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.stores.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminStoresQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminStoresIdQueryKey(
  params: Parameters<typeof client.admin.stores>[0],
  options?: Parameters<ReturnType<typeof client.admin.stores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/stores/{id}', params, keyArgs] as const
}

export function getAdminStoresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.stores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.stores>[0],
  options?: Parameters<ReturnType<typeof client.admin.stores>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.stores>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminStoresIdQueryKey>
  >({
    queryKey: getAdminStoresIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .stores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminStoresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.stores>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.stores>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminStoresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.stores>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminStoresIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminStoresIdMutationKey() {
  return ['admin', '/admin/stores/{id}', 'POST'] as const
}

export function getPostAdminStoresIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.stores>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.stores>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.stores>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.stores>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminStoresIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.stores(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminStoresId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.stores>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.stores>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.stores>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.stores>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.stores>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminStoresIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTaxProvidersQueryKey(
  options?: Parameters<(typeof client.admin)['tax-providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/tax-providers', keyArgs] as const
}

export function getAdminTaxProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['tax-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['tax-providers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['tax-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['tax-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTaxProvidersQueryKey>
  >({
    queryKey: getAdminTaxProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['tax-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTaxProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['tax-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['tax-providers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['tax-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTaxProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['tax-providers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTaxProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminTaxRatesQueryKey(
  options?: Parameters<(typeof client.admin)['tax-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/tax-rates', keyArgs] as const
}

export function getAdminTaxRatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['tax-rates']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['tax-rates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTaxRatesQueryKey>
  >({
    queryKey: getAdminTaxRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['tax-rates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTaxRates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['tax-rates']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['tax-rates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTaxRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['tax-rates']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTaxRatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminTaxRatesMutationKey() {
  return ['admin', '/admin/tax-rates', 'POST'] as const
}

export function getPostAdminTaxRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['tax-rates']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['tax-rates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['tax-rates']['post']>[0]
      options?: Parameters<(typeof client.admin)['tax-rates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTaxRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-rates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTaxRates<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['tax-rates']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['tax-rates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['tax-rates']['post']>[0]
          options?: Parameters<(typeof client.admin)['tax-rates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTaxRatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTaxRatesIdQueryKey(
  params: Parameters<(typeof client.admin)['tax-rates']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/tax-rates/{id}', params, keyArgs] as const
}

export function getAdminTaxRatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['tax-rates']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTaxRatesIdQueryKey>
  >({
    queryKey: getAdminTaxRatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['tax-rates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTaxRatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['tax-rates']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTaxRatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTaxRatesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminTaxRatesIdMutationKey() {
  return ['admin', '/admin/tax-rates/{id}', 'POST'] as const
}

export function getPostAdminTaxRatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['tax-rates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTaxRatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-rates'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['tax-rates']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTaxRatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminTaxRatesIdMutationKey() {
  return ['admin', '/admin/tax-rates/{id}', 'DELETE'] as const
}

export function getDeleteAdminTaxRatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['tax-rates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminTaxRatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-rates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminTaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['tax-rates']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminTaxRatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminTaxRatesIdRulesMutationKey() {
  return ['admin', '/admin/tax-rates/{id}/rules', 'POST'] as const
}

export function getPostAdminTaxRatesIdRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['tax-rates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTaxRatesIdRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-rates'](params).rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTaxRatesIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['tax-rates']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTaxRatesIdRulesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminTaxRatesIdRulesRuleIdMutationKey() {
  return ['admin', '/admin/tax-rates/{id}/rules/{rule_id}', 'DELETE'] as const
}

export function getDeleteAdminTaxRatesIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.admin)['tax-rates']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['tax-rates']>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminTaxRatesIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-rates'](params)
        .rules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminTaxRatesIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['tax-rates']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['tax-rates']>['rules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.admin)['tax-rates']>['rules']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminTaxRatesIdRulesRuleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTaxRegionsQueryKey(
  options?: Parameters<(typeof client.admin)['tax-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/tax-regions', keyArgs] as const
}

export function getAdminTaxRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['tax-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['tax-regions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['tax-regions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['tax-regions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTaxRegionsQueryKey>
  >({
    queryKey: getAdminTaxRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['tax-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTaxRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['tax-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['tax-regions']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['tax-regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTaxRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['tax-regions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTaxRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminTaxRegionsMutationKey() {
  return ['admin', '/admin/tax-regions', 'POST'] as const
}

export function getPostAdminTaxRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['tax-regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['tax-regions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['tax-regions']['post']>[0]
      options?: Parameters<(typeof client.admin)['tax-regions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTaxRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-regions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTaxRegions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['tax-regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['tax-regions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['tax-regions']['post']>[0]
          options?: Parameters<(typeof client.admin)['tax-regions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTaxRegionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTaxRegionsIdQueryKey(
  params: Parameters<(typeof client.admin)['tax-regions']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/tax-regions/{id}', params, keyArgs] as const
}

export function getAdminTaxRegionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['tax-regions']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTaxRegionsIdQueryKey>
  >({
    queryKey: getAdminTaxRegionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['tax-regions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTaxRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['tax-regions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTaxRegionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTaxRegionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminTaxRegionsIdMutationKey() {
  return ['admin', '/admin/tax-regions/{id}', 'POST'] as const
}

export function getPostAdminTaxRegionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['tax-regions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTaxRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-regions'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTaxRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['tax-regions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTaxRegionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminTaxRegionsIdMutationKey() {
  return ['admin', '/admin/tax-regions/{id}', 'DELETE'] as const
}

export function getDeleteAdminTaxRegionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['tax-regions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminTaxRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['tax-regions'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminTaxRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['tax-regions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['tax-regions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.admin)['tax-regions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminTaxRegionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTranslationsQueryKey(
  options?: Parameters<typeof client.admin.translations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/translations', keyArgs] as const
}

export function getAdminTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.translations.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.translations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.translations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTranslationsQueryKey>
  >({
    queryKey: getAdminTranslationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.translations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTranslations<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.translations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.translations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.translations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTranslationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminTranslationsBatchMutationKey() {
  return ['admin', '/admin/translations/batch', 'POST'] as const
}

export function getPostAdminTranslationsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.translations.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.translations.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.translations.batch.post>[0]
      options?: Parameters<typeof client.admin.translations.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTranslationsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.translations.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTranslationsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.translations.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.translations.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.translations.batch.post>[0]
          options?: Parameters<typeof client.admin.translations.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTranslationsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTranslationsEntitiesQueryKey(
  options: Parameters<typeof client.admin.translations.entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/translations/entities', keyArgs] as const
}

export function getAdminTranslationsEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.entities.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.admin.translations.entities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.translations.entities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTranslationsEntitiesQueryKey>
  >({
    queryKey: getAdminTranslationsEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.translations.entities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTranslationsEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.entities.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.translations.entities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTranslationsEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.translations.entities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdminTranslationsEntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminTranslationsSettingsQueryKey(
  options?: Parameters<typeof client.admin.translations.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/translations/settings', keyArgs] as const
}

export function getAdminTranslationsSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.admin.translations.settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.translations.settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTranslationsSettingsQueryKey>
  >({
    queryKey: getAdminTranslationsSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.translations.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTranslationsSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.settings.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.translations.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTranslationsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.translations.settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTranslationsSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminTranslationsSettingsBatchMutationKey() {
  return ['admin', '/admin/translations/settings/batch', 'POST'] as const
}

export function getPostAdminTranslationsSettingsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.settings.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.translations.settings.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.translations.settings.batch.post>[0]
      options?: Parameters<typeof client.admin.translations.settings.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTranslationsSettingsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.translations.settings.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminTranslationsSettingsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.settings.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.translations.settings.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.translations.settings.batch.post>[0]
          options?: Parameters<typeof client.admin.translations.settings.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTranslationsSettingsBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminTranslationsStatisticsQueryKey(
  options: Parameters<typeof client.admin.translations.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/translations/statistics', keyArgs] as const
}

export function getAdminTranslationsStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.statistics.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.admin.translations.statistics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.translations.statistics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTranslationsStatisticsQueryKey>
  >({
    queryKey: getAdminTranslationsStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.translations.statistics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminTranslationsStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.translations.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.translations.statistics.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.translations.statistics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTranslationsStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.translations.statistics.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdminTranslationsStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminUploadsMutationKey() {
  return ['admin', '/admin/uploads', 'POST'] as const
}

export function getPostAdminUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.uploads.post>[0]
      options?: Parameters<typeof client.admin.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.uploads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.uploads.post>[0]
          options?: Parameters<typeof client.admin.uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminUploadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminUploadsPresignedUrlsMutationKey() {
  return ['admin', '/admin/uploads/presigned-urls', 'POST'] as const
}

export function getPostAdminUploadsPresignedUrlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.uploads)['presigned-urls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.uploads)['presigned-urls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin.uploads)['presigned-urls']['post']>[0]
      options?: Parameters<(typeof client.admin.uploads)['presigned-urls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUploadsPresignedUrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.uploads['presigned-urls'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminUploadsPresignedUrls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.uploads)['presigned-urls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin.uploads)['presigned-urls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin.uploads)['presigned-urls']['post']>[0]
          options?: Parameters<(typeof client.admin.uploads)['presigned-urls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminUploadsPresignedUrlsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminUploadsIdQueryKey(
  params: Parameters<typeof client.admin.uploads>[0],
  options?: Parameters<ReturnType<typeof client.admin.uploads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/uploads/{id}', params, keyArgs] as const
}

export function getAdminUploadsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.uploads>[0],
  options?: Parameters<ReturnType<typeof client.admin.uploads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUploadsIdQueryKey>
  >({
    queryKey: getAdminUploadsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminUploadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.uploads>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUploadsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.uploads>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUploadsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteAdminUploadsIdMutationKey() {
  return ['admin', '/admin/uploads/{id}', 'DELETE'] as const
}

export function getDeleteAdminUploadsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.uploads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.uploads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUploadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.uploads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminUploadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.uploads>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.uploads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.uploads>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.uploads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminUploadsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminUsersQueryKey(options?: Parameters<typeof client.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users', keyArgs] as const
}

export function getAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersQueryKey>
  >({
    queryKey: getAdminUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminUsersMeQueryKey(options?: Parameters<typeof client.admin.users.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/me', keyArgs] as const
}

export function getAdminUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersMeQueryKey>
  >({
    queryKey: getAdminUsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.me.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAdminUsersMeMutationKey() {
  return ['admin', '/admin/users/me', 'POST'] as const
}

export function getPostAdminUsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.me.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.users.me.post>[0]
      options?: Parameters<typeof client.admin.users.me.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.me.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.users.me.post>[0]
          options?: Parameters<typeof client.admin.users.me.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminUsersMeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminUsersIdQueryKey(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/{id}', params, keyArgs] as const
}

export function getAdminUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdQueryKey>
  >({
    queryKey: getAdminUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminUsersIdMutationKey() {
  return ['admin', '/admin/users/{id}', 'POST'] as const
}

export function getPostAdminUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users>['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminUsersIdMutationKey() {
  return ['admin', '/admin/users/{id}', 'DELETE'] as const
}

export function getDeleteAdminUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminUsersIdAuthProvidersQueryKey(
  params: Parameters<typeof client.admin.users>[0],
) {
  return ['admin', '/admin/users/{id}/auth-providers', params] as const
}

export function getAdminUsersIdAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['auth-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['auth-providers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['auth-providers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['auth-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdAuthProvidersQueryKey>
  >({
    queryKey: getAdminUsersIdAuthProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        ['auth-providers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminUsersIdAuthProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['auth-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['auth-providers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['auth-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersIdAuthProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['auth-providers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminUsersIdAuthProvidersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminUsersIdResetPasswordMutationKey() {
  return ['admin', '/admin/users/{id}/reset-password', 'POST'] as const
}

export function getPostAdminUsersIdResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['reset-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminUsersIdResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['reset-password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminUsersIdResetPasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminUsersIdRolesQueryKey(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/{id}/roles', params, keyArgs] as const
}

export function getAdminUsersIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdRolesQueryKey>
  >({
    queryKey: getAdminUsersIdRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminUsersIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['roles']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersIdRolesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAdminUsersIdRolesMutationKey() {
  return ['admin', '/admin/users/{id}/roles', 'POST'] as const
}

export function getPostAdminUsersIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminUsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminUsersIdRolesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminUsersIdRolesMutationKey() {
  return ['admin', '/admin/users/{id}/roles', 'DELETE'] as const
}

export function getDeleteAdminUsersIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['roles']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['roles']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminUsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['roles']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users>['roles']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['roles']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminUsersIdRolesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminUsersIdRolesRoleIdMutationKey() {
  return ['admin', '/admin/users/{id}/roles/{role_id}', 'DELETE'] as const
}

export function getDeleteAdminUsersIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.users>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).roles(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminUsersIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.users>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.users>['roles']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminUsersIdRolesRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminViewsEntitiesQueryKey() {
  return ['admin', '/admin/views/entities'] as const
}

export function getAdminViewsEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.views.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.views.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.views.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.views.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewsEntitiesQueryKey>
  >({
    queryKey: getAdminViewsEntitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.views.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminViewsEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.views.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.views.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.views.entities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminViewsEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.views.entities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminViewsEntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminViewsEntityColumnsQueryKey(
  params: Parameters<typeof client.admin.views>[0],
) {
  return ['admin', '/admin/views/{entity}/columns', params] as const
}

export function getAdminViewsEntityColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.views>[0],
  options?: Parameters<ReturnType<typeof client.admin.views>['columns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.views>['columns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewsEntityColumnsQueryKey>
  >({
    queryKey: getAdminViewsEntityColumnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .views(params)
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminViewsEntityColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['columns']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.views>['columns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminViewsEntityColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.views>['columns']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminViewsEntityColumnsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdminViewsEntityConfigurationsQueryKey(
  params: Parameters<typeof client.admin.views>[0],
  options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/views/{entity}/configurations', params, keyArgs] as const
}

export function getAdminViewsEntityConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.views>[0],
  options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewsEntityConfigurationsQueryKey>
  >({
    queryKey: getAdminViewsEntityConfigurationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .views(params)
        .configurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminViewsEntityConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminViewsEntityConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminViewsEntityConfigurationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminViewsEntityConfigurationsMutationKey() {
  return ['admin', '/admin/views/{entity}/configurations', 'POST'] as const
}

export function getPostAdminViewsEntityConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.views>['configurations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminViewsEntityConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.views(params).configurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminViewsEntityConfigurations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.views>['configurations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminViewsEntityConfigurationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminViewsEntityConfigurationsActiveQueryKey(
  params: Parameters<typeof client.admin.views>[0],
  options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/views/{entity}/configurations/active', params, keyArgs] as const
}

export function getAdminViewsEntityConfigurationsActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.views>[0],
  options?: Parameters<ReturnType<typeof client.admin.views>['configurations']['active']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewsEntityConfigurationsActiveQueryKey>
  >({
    queryKey: getAdminViewsEntityConfigurationsActiveQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .views(params)
        .configurations.active.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminViewsEntityConfigurationsActive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminViewsEntityConfigurationsActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.admin.views>['configurations']['active']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminViewsEntityConfigurationsActiveQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAdminViewsEntityConfigurationsActiveMutationKey() {
  return ['admin', '/admin/views/{entity}/configurations/active', 'POST'] as const
}

export function getPostAdminViewsEntityConfigurationsActiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.views>['configurations']['active']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.views>['configurations']['active']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminViewsEntityConfigurationsActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .views(params)
        .configurations.active.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminViewsEntityConfigurationsActive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.admin.views>['configurations']['active']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.admin.views>['configurations']['active']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.admin.views>['configurations']['active']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminViewsEntityConfigurationsActiveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminViewsEntityConfigurationsIdQueryKey(
  params: Parameters<typeof client.admin.views>[0],
  params2: Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/views/{entity}/configurations/{id}', params, params2, keyArgs] as const
}

export function getAdminViewsEntityConfigurationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.views>[0],
  params2: Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminViewsEntityConfigurationsIdQueryKey>
  >({
    queryKey: getAdminViewsEntityConfigurationsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .views(params)
        .configurations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminViewsEntityConfigurationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminViewsEntityConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.admin.views>['configurations']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminViewsEntityConfigurationsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAdminViewsEntityConfigurationsIdMutationKey() {
  return ['admin', '/admin/views/{entity}/configurations/{id}', 'POST'] as const
}

export function getPostAdminViewsEntityConfigurationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.views>[0],
  params2: Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminViewsEntityConfigurationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .views(params)
        .configurations(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminViewsEntityConfigurationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.views>['configurations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminViewsEntityConfigurationsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdminViewsEntityConfigurationsIdMutationKey() {
  return ['admin', '/admin/views/{entity}/configurations/{id}', 'DELETE'] as const
}

export function getDeleteAdminViewsEntityConfigurationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.views>[0],
  params2: Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminViewsEntityConfigurationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .views(params)
        .configurations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdminViewsEntityConfigurationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.views>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.views>['configurations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.admin.views>['configurations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminViewsEntityConfigurationsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminWorkflowsExecutionsQueryKey(
  options?: Parameters<(typeof client.admin)['workflows-executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/workflows-executions', keyArgs] as const
}

export function getAdminWorkflowsExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['workflows-executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['workflows-executions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['workflows-executions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['workflows-executions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWorkflowsExecutionsQueryKey>
  >({
    queryKey: getAdminWorkflowsExecutionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['workflows-executions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminWorkflowsExecutions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['workflows-executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['workflows-executions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['workflows-executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWorkflowsExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['workflows-executions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminWorkflowsExecutionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdminWorkflowsExecutionsIdQueryKey(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/workflows-executions/{id}', params, keyArgs] as const
}

export function getAdminWorkflowsExecutionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWorkflowsExecutionsIdQueryKey>
  >({
    queryKey: getAdminWorkflowsExecutionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['workflows-executions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminWorkflowsExecutionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWorkflowsExecutionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminWorkflowsExecutionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdminWorkflowsExecutionsWorkflowIdRunMutationKey() {
  return ['admin', '/admin/workflows-executions/{workflow_id}/run', 'POST'] as const
}

export function getPostAdminWorkflowsExecutionsWorkflowIdRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['workflows-executions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWorkflowsExecutionsWorkflowIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['workflows-executions'](params).run.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminWorkflowsExecutionsWorkflowIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['workflows-executions']>['run']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminWorkflowsExecutionsWorkflowIdRunMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminWorkflowsExecutionsWorkflowIdStepsFailureMutationKey() {
  return ['admin', '/admin/workflows-executions/{workflow_id}/steps/failure', 'POST'] as const
}

export function getPostAdminWorkflowsExecutionsWorkflowIdStepsFailureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['workflows-executions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWorkflowsExecutionsWorkflowIdStepsFailureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['workflows-executions'](params).steps.failure.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminWorkflowsExecutionsWorkflowIdStepsFailure<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['workflows-executions']>['steps']['failure']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminWorkflowsExecutionsWorkflowIdStepsFailureMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdminWorkflowsExecutionsWorkflowIdStepsSuccessMutationKey() {
  return ['admin', '/admin/workflows-executions/{workflow_id}/steps/success', 'POST'] as const
}

export function getPostAdminWorkflowsExecutionsWorkflowIdStepsSuccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['workflows-executions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWorkflowsExecutionsWorkflowIdStepsSuccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['workflows-executions'](params).steps.success.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdminWorkflowsExecutionsWorkflowIdStepsSuccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.admin)['workflows-executions']>['steps']['success']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminWorkflowsExecutionsWorkflowIdStepsSuccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdminWorkflowsExecutionsWorkflowIdSubscribeQueryKey(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
) {
  return ['admin', '/admin/workflows-executions/{workflow_id}/subscribe', params] as const
}

export function getAdminWorkflowsExecutionsWorkflowIdSubscribeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWorkflowsExecutionsWorkflowIdSubscribeQueryKey>
  >({
    queryKey: getAdminWorkflowsExecutionsWorkflowIdSubscribeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['workflows-executions'](params).subscribe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminWorkflowsExecutionsWorkflowIdSubscribe<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWorkflowsExecutionsWorkflowIdSubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.admin)['workflows-executions']>['subscribe']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminWorkflowsExecutionsWorkflowIdSubscribeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAdminWorkflowsExecutionsWorkflowIdTransactionIdQueryKey(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin',
    '/admin/workflows-executions/{workflow_id}/{transaction_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdminWorkflowsExecutionsWorkflowIdTransactionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWorkflowsExecutionsWorkflowIdTransactionIdQueryKey>
  >({
    queryKey: getAdminWorkflowsExecutionsWorkflowIdTransactionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['workflows-executions'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminWorkflowsExecutionsWorkflowIdTransactionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['workflows-executions']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWorkflowsExecutionsWorkflowIdTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminWorkflowsExecutionsWorkflowIdTransactionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeQueryKey(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>>[0],
) {
  return [
    'admin',
    '/admin/workflows-executions/{workflow_id}/{transaction_id}/subscribe',
    params,
    params2,
  ] as const
}

export function getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['workflows-executions']>[0],
  params2: Parameters<ReturnType<(typeof client.admin)['workflows-executions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeQueryKey>
  >({
    queryKey: getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['workflows-executions'](params)(
        params2,
      ).subscribe.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribe<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['workflows-executions']>[0],
  params2: () => Parameters<ReturnType<(typeof client.admin)['workflows-executions']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.admin)['workflows-executions']>
              >['subscribe']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.admin)['workflows-executions']>>['subscribe']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAuthMfaChallengesIdVerifyMutationKey() {
  return ['auth', '/auth/mfa/challenges/{id}/verify', 'POST'] as const
}

export function getPostAuthMfaChallengesIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.mfa.challenges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaChallengesIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.challenges(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthMfaChallengesIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.mfa.challenges>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthMfaChallengesIdVerifyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAuthMfaFactorsQueryKey() {
  return ['auth', '/auth/mfa/factors'] as const
}

export function getAuthMfaFactorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.mfa.factors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthMfaFactorsQueryKey>
  >({
    queryKey: getAuthMfaFactorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.mfa.factors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAuthMfaFactors<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.factors.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthMfaFactorsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAuthMfaFactorsMutationKey() {
  return ['auth', '/auth/mfa/factors', 'POST'] as const
}

export function getPostAuthMfaFactorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.mfa.factors.post>[0]
      options?: Parameters<typeof client.auth.mfa.factors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaFactorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.factors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.mfa.factors.post>[0]
          options?: Parameters<typeof client.auth.mfa.factors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthMfaFactorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAuthMfaFactorsIdMutationKey() {
  return ['auth', '/auth/mfa/factors/{id}', 'DELETE'] as const
}

export function getDeleteAuthMfaFactorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.mfa.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthMfaFactorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.factors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAuthMfaFactorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.mfa.factors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuthMfaFactorsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthMfaFactorsIdVerifyMutationKey() {
  return ['auth', '/auth/mfa/factors/{id}/verify', 'POST'] as const
}

export function getPostAuthMfaFactorsIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.mfa.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaFactorsIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.factors(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthMfaFactorsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.mfa.factors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthMfaFactorsIdVerifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthMfaRecoveryCodesMutationKey() {
  return ['auth', '/auth/mfa/recovery-codes', 'POST'] as const
}

export function getPostAuthMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa['recovery-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
          options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthMfaRecoveryCodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthSessionMutationKey() {
  return ['auth', '/auth/session', 'POST'] as const
}

export function getPostAuthSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.post>[0]
      options?: Parameters<typeof client.auth.session.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthSession<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.session.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.session.post>[0]
          options?: Parameters<typeof client.auth.session.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAuthSessionMutationKey() {
  return ['auth', '/auth/session', 'DELETE'] as const
}

export function getDeleteAuthSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.delete>[0]
      options?: Parameters<typeof client.auth.session.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAuthSession<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.session.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.session.delete>[0]
          options?: Parameters<typeof client.auth.session.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuthSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthTokenRefreshMutationKey() {
  return ['auth', '/auth/token/refresh', 'POST'] as const
}

export function getPostAuthTokenRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.refresh.post>[0]
      options?: Parameters<typeof client.auth.token.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthTokenRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.token.refresh.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.token.refresh.post>[0]
          options?: Parameters<typeof client.auth.token.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthTokenRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAuthUserProvidersQueryKey() {
  return ['auth', '/auth/user/providers'] as const
}

export function getAuthUserProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.user.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.user.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.user.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.user.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUserProvidersQueryKey>
  >({
    queryKey: getAuthUserProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.user.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAuthUserProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.user.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.user.providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.user.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUserProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.user.providers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthUserProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAuthUserAuthProviderMutationKey() {
  return ['auth', '/auth/user/{auth_provider}', 'POST'] as const
}

export function getPostAuthUserAuthProviderMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.user>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.user>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.user>['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.user>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUserAuthProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.user(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthUserAuthProvider<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.user>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.user>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.user>['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.user>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthUserAuthProviderMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthUserAuthProviderCallbackMutationKey() {
  return ['auth', '/auth/user/{auth_provider}/callback', 'POST'] as const
}

export function getPostAuthUserAuthProviderCallbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['callback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.user>['callback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.user>['callback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.user>['callback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUserAuthProviderCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.user(params).callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthUserAuthProviderCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['callback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.user>['callback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.user>['callback']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.user>['callback']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthUserAuthProviderCallbackMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthUserAuthProviderRegisterMutationKey() {
  return ['auth', '/auth/user/{auth_provider}/register', 'POST'] as const
}

export function getPostAuthUserAuthProviderRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.user>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.user>['register']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.user>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUserAuthProviderRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.user(params).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthUserAuthProviderRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.user>['register']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.user>['register']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.user>['register']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthUserAuthProviderRegisterMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthUserAuthProviderResetPasswordMutationKey() {
  return ['auth', '/auth/user/{auth_provider}/reset-password', 'POST'] as const
}

export function getPostAuthUserAuthProviderResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.user>['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.user>['reset-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.user>['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUserAuthProviderResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.user(params)['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthUserAuthProviderResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.user>['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.user>['reset-password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.user>['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthUserAuthProviderResetPasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthUserAuthProviderUpdateMutationKey() {
  return ['auth', '/auth/user/{auth_provider}/update', 'POST'] as const
}

export function getPostAuthUserAuthProviderUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.user>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.user>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.user>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUserAuthProviderUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.user(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthUserAuthProviderUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.user>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.user>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.user>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.user>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.user>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthUserAuthProviderUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthAuthProviderUserMutationKey() {
  return ['auth', '/auth/{auth_provider}/user', 'POST'] as const
}

export function getPostAuthAuthProviderUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth>['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth>['user']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth>['user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAuthProviderUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth(params).user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthAuthProviderUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth>['user']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth>['user']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth>['user']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthAuthProviderUserMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
