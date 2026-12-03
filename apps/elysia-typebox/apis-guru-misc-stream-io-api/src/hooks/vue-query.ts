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

export function getAppKey() {
  return ['app'] as const
}

export function getBlocklistsKey() {
  return ['blocklists'] as const
}

export function getCallsKey() {
  return ['calls'] as const
}

export function getCampaignsKey() {
  return ['campaigns'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getChanneltypesKey() {
  return ['channeltypes'] as const
}

export function getCheckPushKey() {
  return ['check_push'] as const
}

export function getCheckSqsKey() {
  return ['check_sqs'] as const
}

export function getCommandsKey() {
  return ['commands'] as const
}

export function getConnectKey() {
  return ['connect'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getExportChannelsKey() {
  return ['export_channels'] as const
}

export function getGuestKey() {
  return ['guest'] as const
}

export function getImportUrlsKey() {
  return ['import_urls'] as const
}

export function getImportsKey() {
  return ['imports'] as const
}

export function getLongpollKey() {
  return ['longpoll'] as const
}

export function getMembersKey() {
  return ['members'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getModerationKey() {
  return ['moderation'] as const
}

export function getOgKey() {
  return ['og'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getPushProvidersKey() {
  return ['push_providers'] as const
}

export function getQueryBannedUsersKey() {
  return ['query_banned_users'] as const
}

export function getRateLimitsKey() {
  return ['rate_limits'] as const
}

export function getRecipientsKey() {
  return ['recipients'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSegmentsKey() {
  return ['segments'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAppQueryKey() {
  return ['app', '/app'] as const
}

export function getAppQueryOptions(options?: Parameters<typeof client.app.get>[0]) {
  return {
    queryKey: getAppQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApp<
  TData = Extract<Awaited<ReturnType<typeof client.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app.get>>, { error: null }>['data'],
          ReturnType<typeof getAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchAppMutationKey() {
  return ['app', '/app', 'PATCH'] as const
}

export function getPatchAppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.app.patch>[0]
      options?: Parameters<typeof client.app.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApp<
  TError = Exclude<Awaited<ReturnType<typeof client.app.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.app.patch>[0]
            options?: Parameters<typeof client.app.patch>[1]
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
  const mutationDefaults = getPatchAppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBlocklistsQueryKey() {
  return ['blocklists', '/blocklists'] as const
}

export function getBlocklistsQueryOptions(options?: Parameters<typeof client.blocklists.get>[0]) {
  return {
    queryKey: getBlocklistsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocklists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBlocklists<
  TData = Extract<Awaited<ReturnType<typeof client.blocklists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocklists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.blocklists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.blocklists.get>>, { error: null }>['data'],
          ReturnType<typeof getBlocklistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocklists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlocklistsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocklists.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBlocklistsMutationKey() {
  return ['blocklists', '/blocklists', 'POST'] as const
}

export function getPostBlocklistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.blocklists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.blocklists.post>[0]
      options?: Parameters<typeof client.blocklists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlocklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBlocklists<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.blocklists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.blocklists.post>[0]
            options?: Parameters<typeof client.blocklists.post>[1]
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
  const mutationDefaults = getPostBlocklistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBlocklistsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
) {
  return ['blocklists', '/blocklists/{name}', toValue(params)] as const
}

export function getBlocklistsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: Parameters<ReturnType<typeof client.blocklists>['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocklistsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocklists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBlocklistsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocklistsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocklists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBlocklistsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocklists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBlocklistsNameMutationKey() {
  return ['blocklists', '/blocklists/{name}', 'PUT'] as const
}

export function getPutBlocklistsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.blocklists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.blocklists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBlocklistsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBlocklistsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.blocklists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.blocklists>['put']>[1]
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
  const mutationDefaults = getPutBlocklistsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBlocklistsNameMutationKey() {
  return ['blocklists', '/blocklists/{name}', 'DELETE'] as const
}

export function getDeleteBlocklistsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.blocklists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.blocklists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlocklistsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBlocklistsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.blocklists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.blocklists>['delete']>[1]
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
  const mutationDefaults = getDeleteBlocklistsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsIndexMutationKey() {
  return ['calls', '/calls/', 'POST'] as const
}

export function getPostCallsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.calls.post>[0]
      options?: Parameters<typeof client.calls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calls.post>[0]
            options?: Parameters<typeof client.calls.post>[1]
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
  const mutationDefaults = getPostCallsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallIdMutationKey() {
  return ['calls', '/calls/{call_id}', 'POST'] as const
}

export function getPostCallsCallIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['post']>[1]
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
  const mutationDefaults = getPostCallsCallIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignsQueryKey(options?: Parameters<typeof client.campaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns', keyArgs] as const
}

export function getCampaignsQueryOptions(options?: Parameters<typeof client.campaigns.get>[0]) {
  return {
    queryKey: getCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          ReturnType<typeof getCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCampaignsMutationKey() {
  return ['campaigns', '/campaigns', 'POST'] as const
}

export function getPostCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.campaigns.post>[0]
      options?: Parameters<typeof client.campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.campaigns.post>[0]
            options?: Parameters<typeof client.campaigns.post>[1]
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
  const mutationDefaults = getPostCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCampaignsIdMutationKey() {
  return ['campaigns', '/campaigns/{id}', 'PUT'] as const
}

export function getPutCampaignsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCampaignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['put']>[1]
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
  const mutationDefaults = getPutCampaignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCampaignsIdMutationKey() {
  return ['campaigns', '/campaigns/{id}', 'DELETE'] as const
}

export function getDeleteCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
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
  const mutationDefaults = getDeleteCampaignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCampaignsIdResumeMutationKey() {
  return ['campaigns', '/campaigns/{id}/resume', 'PATCH'] as const
}

export function getPatchCampaignsIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['resume']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['resume']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['resume']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['resume']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignsIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).resume.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignsIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['resume']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['resume']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.campaigns>['resume']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['resume']['patch']>[1]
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
  const mutationDefaults = getPatchCampaignsIdResumeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCampaignsIdScheduleMutationKey() {
  return ['campaigns', '/campaigns/{id}/schedule', 'PATCH'] as const
}

export function getPatchCampaignsIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedule']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedule']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['schedule']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['schedule']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignsIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).schedule.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignsIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedule']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedule']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['schedule']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['schedule']['patch']>[1]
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
  const mutationDefaults = getPatchCampaignsIdScheduleMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCampaignsIdStopMutationKey() {
  return ['campaigns', '/campaigns/{id}/stop', 'PATCH'] as const
}

export function getPatchCampaignsIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['stop']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['stop']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['stop']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['stop']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignsIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).stop.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignsIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['stop']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['stop']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.campaigns>['stop']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['stop']['patch']>[1]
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
  const mutationDefaults = getPatchCampaignsIdStopMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCampaignsIdTestMutationKey() {
  return ['campaigns', '/campaigns/{id}/test', 'POST'] as const
}

export function getPostCampaignsIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[1]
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
  const mutationDefaults = getPostCampaignsIdTestMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsMutationKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function getPostChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.post>[0]
            options?: Parameters<typeof client.channels.post>[1]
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
  const mutationDefaults = getPostChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsDeleteMutationKey() {
  return ['channels', '/channels/delete', 'POST'] as const
}

export function getPostChannelsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.delete.post>[0]
      options?: Parameters<typeof client.channels.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.delete.post>[0]
            options?: Parameters<typeof client.channels.delete.post>[1]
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
  const mutationDefaults = getPostChannelsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsReadMutationKey() {
  return ['channels', '/channels/read', 'POST'] as const
}

export function getPostChannelsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.read.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.read.post>[0]
      options?: Parameters<typeof client.channels.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.read.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.read.post>[0]
            options?: Parameters<typeof client.channels.read.post>[1]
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
  const mutationDefaults = getPostChannelsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeQueryMutationKey() {
  return ['channels', '/channels/{type}/query', 'POST'] as const
}

export function getPostChannelsTypeQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(toValue(params)).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['query']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeQueryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdMutationKey() {
  return ['channels', '/channels/{type}/{id}', 'POST'] as const
}

export function getPostChannelsTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsTypeIdMutationKey() {
  return ['channels', '/channels/{type}/{id}', 'DELETE'] as const
}

export function getDeleteChannelsTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['delete']>[1]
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
  const mutationDefaults = getDeleteChannelsTypeIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchChannelsTypeIdMutationKey() {
  return ['channels', '/channels/{type}/{id}', 'PATCH'] as const
}

export function getPatchChannelsTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelsTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelsTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['patch']>[1]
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
  const mutationDefaults = getPatchChannelsTypeIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdCallMutationKey() {
  return ['channels', '/channels/{type}/{id}/call', 'POST'] as const
}

export function getPostChannelsTypeIdCallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['call']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['call']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['call']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['call']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .call.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdCall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['call']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['call']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['call']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['call']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdCallMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdEventMutationKey() {
  return ['channels', '/channels/{type}/{id}/event', 'POST'] as const
}

export function getPostChannelsTypeIdEventMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['event']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['event']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['event']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['event']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .event.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdEvent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['event']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['event']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['event']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['event']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdEventMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdFileMutationKey() {
  return ['channels', '/channels/{type}/{id}/file', 'POST'] as const
}

export function getPostChannelsTypeIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdFileMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsTypeIdFileMutationKey() {
  return ['channels', '/channels/{type}/{id}/file', 'DELETE'] as const
}

export function getDeleteChannelsTypeIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTypeIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .file.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTypeIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>>['file']['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['file']['delete']
            >[1]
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
  const mutationDefaults = getDeleteChannelsTypeIdFileMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdHideMutationKey() {
  return ['channels', '/channels/{type}/{id}/hide', 'POST'] as const
}

export function getPostChannelsTypeIdHideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .hide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdHide<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['hide']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdHideMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdImageMutationKey() {
  return ['channels', '/channels/{type}/{id}/image', 'POST'] as const
}

export function getPostChannelsTypeIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdImageMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsTypeIdImageMutationKey() {
  return ['channels', '/channels/{type}/{id}/image', 'DELETE'] as const
}

export function getDeleteChannelsTypeIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTypeIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .image.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTypeIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>>['image']['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['image']['delete']
            >[1]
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
  const mutationDefaults = getDeleteChannelsTypeIdImageMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdMessageMutationKey() {
  return ['channels', '/channels/{type}/{id}/message', 'POST'] as const
}

export function getPostChannelsTypeIdMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['message']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['message']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdMessage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['message']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['message']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['message']['post']
            >[1]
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
  const mutationDefaults = getPostChannelsTypeIdMessageMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsTypeIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels',
    '/channels/{type}/{id}/messages',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getChannelsTypeIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsTypeIdMessagesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsTypeIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsTypeIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelsTypeIdMessagesQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channels(toValue(params))(toValue(params2))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdQueryMutationKey() {
  return ['channels', '/channels/{type}/{id}/query', 'POST'] as const
}

export function getPostChannelsTypeIdQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['query']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['query']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['query']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdQueryMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdReadMutationKey() {
  return ['channels', '/channels/{type}/{id}/read', 'POST'] as const
}

export function getPostChannelsTypeIdReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['read']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['read']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['read']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['read']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdReadMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdShowMutationKey() {
  return ['channels', '/channels/{type}/{id}/show', 'POST'] as const
}

export function getPostChannelsTypeIdShowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['show']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['show']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['show']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['show']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdShowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .show.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdShow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['show']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['show']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['show']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['show']['post']>[1]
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
  const mutationDefaults = getPostChannelsTypeIdShowMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdStopWatchingMutationKey() {
  return ['channels', '/channels/{type}/{id}/stop-watching', 'POST'] as const
}

export function getPostChannelsTypeIdStopWatchingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdStopWatchingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        ['stop-watching'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdStopWatching<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['stop-watching']['post']
            >[1]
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
  const mutationDefaults = getPostChannelsTypeIdStopWatchingMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdTruncateMutationKey() {
  return ['channels', '/channels/{type}/{id}/truncate', 'POST'] as const
}

export function getPostChannelsTypeIdTruncateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdTruncateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .truncate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdTruncate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['truncate']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['truncate']['post']
            >[1]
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
  const mutationDefaults = getPostChannelsTypeIdTruncateMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsTypeIdUnreadMutationKey() {
  return ['channels', '/channels/{type}/{id}/unread', 'POST'] as const
}

export function getPostChannelsTypeIdUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTypeIdUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(toValue(params))(toValue(params2))
        .unread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTypeIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channels>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>>['unread']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>>['unread']['post']
            >[1]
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
  const mutationDefaults = getPostChannelsTypeIdUnreadMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChanneltypesQueryKey() {
  return ['channeltypes', '/channeltypes'] as const
}

export function getChanneltypesQueryOptions(
  options?: Parameters<typeof client.channeltypes.get>[0],
) {
  return {
    queryKey: getChanneltypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channeltypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChanneltypes<
  TData = Extract<Awaited<ReturnType<typeof client.channeltypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channeltypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channeltypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channeltypes.get>>, { error: null }>['data'],
          ReturnType<typeof getChanneltypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channeltypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChanneltypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channeltypes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChanneltypesMutationKey() {
  return ['channeltypes', '/channeltypes', 'POST'] as const
}

export function getPostChanneltypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channeltypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channeltypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channeltypes.post>[0]
      options?: Parameters<typeof client.channeltypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChanneltypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channeltypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChanneltypes<
  TError = Exclude<Awaited<ReturnType<typeof client.channeltypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channeltypes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channeltypes.post>[0]
            options?: Parameters<typeof client.channeltypes.post>[1]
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
  const mutationDefaults = getPostChanneltypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChanneltypesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>,
) {
  return ['channeltypes', '/channeltypes/{name}', toValue(params)] as const
}

export function getChanneltypesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>,
  options?: Parameters<ReturnType<typeof client.channeltypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getChanneltypesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channeltypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChanneltypesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channeltypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channeltypes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channeltypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channeltypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChanneltypesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channeltypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChanneltypesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channeltypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChanneltypesNameMutationKey() {
  return ['channeltypes', '/channeltypes/{name}', 'PUT'] as const
}

export function getPutChanneltypesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channeltypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channeltypes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channeltypes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.channeltypes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChanneltypesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channeltypes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChanneltypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channeltypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channeltypes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channeltypes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.channeltypes>['put']>[1]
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
  const mutationDefaults = getPutChanneltypesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChanneltypesNameMutationKey() {
  return ['channeltypes', '/channeltypes/{name}', 'DELETE'] as const
}

export function getDeleteChanneltypesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channeltypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channeltypes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channeltypes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channeltypes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChanneltypesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channeltypes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChanneltypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channeltypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channeltypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channeltypes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.channeltypes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channeltypes>['delete']>[1]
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
  const mutationDefaults = getDeleteChanneltypesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCheckPushMutationKey() {
  return ['check_push', '/check_push', 'POST'] as const
}

export function getPostCheckPushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check_push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check_push.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.check_push.post>[0]
      options?: Parameters<typeof client.check_push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckPushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckPush<
  TError = Exclude<Awaited<ReturnType<typeof client.check_push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.check_push.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.check_push.post>[0]
            options?: Parameters<typeof client.check_push.post>[1]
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
  const mutationDefaults = getPostCheckPushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCheckSqsMutationKey() {
  return ['check_sqs', '/check_sqs', 'POST'] as const
}

export function getPostCheckSqsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check_sqs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check_sqs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.check_sqs.post>[0]
      options?: Parameters<typeof client.check_sqs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckSqsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_sqs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckSqs<
  TError = Exclude<Awaited<ReturnType<typeof client.check_sqs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.check_sqs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.check_sqs.post>[0]
            options?: Parameters<typeof client.check_sqs.post>[1]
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
  const mutationDefaults = getPostCheckSqsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandsQueryKey() {
  return ['commands', '/commands'] as const
}

export function getCommandsQueryOptions(options?: Parameters<typeof client.commands.get>[0]) {
  return {
    queryKey: getCommandsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommands<
  TData = Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.commands.get>>, { error: null }>['data'],
          ReturnType<typeof getCommandsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommandsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commands.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCommandsMutationKey() {
  return ['commands', '/commands', 'POST'] as const
}

export function getPostCommandsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.commands.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.commands.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.commands.post>[0]
      options?: Parameters<typeof client.commands.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommands<
  TError = Exclude<Awaited<ReturnType<typeof client.commands.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.commands.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.commands.post>[0]
            options?: Parameters<typeof client.commands.post>[1]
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
  const mutationDefaults = getPostCommandsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>,
) {
  return ['commands', '/commands/{name}', toValue(params)] as const
}

export function getCommandsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>,
  options?: Parameters<ReturnType<typeof client.commands>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .commands(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.commands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.commands>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.commands>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.commands>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.commands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommandsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .commands(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommandsNameMutationKey() {
  return ['commands', '/commands/{name}', 'PUT'] as const
}

export function getPutCommandsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.commands>['put']>[0]
      options?: Parameters<ReturnType<typeof client.commands>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommandsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommandsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.commands>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.commands>['put']>[0]
            options?: Parameters<ReturnType<typeof client.commands>['put']>[1]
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
  const mutationDefaults = getPutCommandsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommandsNameMutationKey() {
  return ['commands', '/commands/{name}', 'DELETE'] as const
}

export function getDeleteCommandsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.commands>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.commands>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commands(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.commands>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.commands>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.commands>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.commands>['delete']>[1]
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
  const mutationDefaults = getDeleteCommandsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectQueryKey(options?: Parameters<typeof client.connect.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connect', '/connect', keyArgs] as const
}

export function getConnectQueryOptions(options?: Parameters<typeof client.connect.get>[0]) {
  return {
    queryKey: getConnectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnect<
  TData = Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
          ReturnType<typeof getConnectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connect.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDevicesQueryKey(options?: Parameters<typeof client.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices', keyArgs] as const
}

export function getDevicesQueryOptions(options?: Parameters<typeof client.devices.get>[0]) {
  return {
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.devices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDevicesMutationKey() {
  return ['devices', '/devices', 'POST'] as const
}

export function getPostDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devices.post>[0]
      options?: Parameters<typeof client.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.devices.post>[0]
            options?: Parameters<typeof client.devices.post>[1]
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
  const mutationDefaults = getPostDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDevicesMutationKey() {
  return ['devices', '/devices', 'DELETE'] as const
}

export function getDeleteDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devices.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.devices.delete>[0]
      options?: Parameters<typeof client.devices.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.devices.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.devices.delete>[0]
            options?: Parameters<typeof client.devices.delete>[1]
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
  const mutationDefaults = getDeleteDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportUsersMutationKey() {
  return ['export', '/export/users', 'POST'] as const
}

export function getPostExportUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.export.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.export.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.export.users.post>[0]
      options?: Parameters<typeof client.export.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.export.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.export.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.export.users.post>[0]
            options?: Parameters<typeof client.export.users.post>[1]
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
  const mutationDefaults = getPostExportUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportChannelsMutationKey() {
  return ['export_channels', '/export_channels', 'POST'] as const
}

export function getPostExportChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.export_channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.export_channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.export_channels.post>[0]
      options?: Parameters<typeof client.export_channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export_channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.export_channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.export_channels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.export_channels.post>[0]
            options?: Parameters<typeof client.export_channels.post>[1]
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
  const mutationDefaults = getPostExportChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportChannelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export_channels>[0]>,
) {
  return ['export_channels', '/export_channels/{id}', toValue(params)] as const
}

export function getExportChannelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export_channels>[0]>,
  options?: Parameters<ReturnType<typeof client.export_channels>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportChannelsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .export_channels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExportChannelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export_channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export_channels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.export_channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export_channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export_channels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportChannelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export_channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExportChannelsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .export_channels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGuestMutationKey() {
  return ['guest', '/guest', 'POST'] as const
}

export function getPostGuestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.guest.post>[0]
      options?: Parameters<typeof client.guest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGuestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGuest<
  TError = Exclude<Awaited<ReturnType<typeof client.guest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.guest.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.guest.post>[0]
            options?: Parameters<typeof client.guest.post>[1]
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
  const mutationDefaults = getPostGuestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportUrlsMutationKey() {
  return ['import_urls', '/import_urls', 'POST'] as const
}

export function getPostImportUrlsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import_urls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import_urls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import_urls.post>[0]
      options?: Parameters<typeof client.import_urls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportUrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import_urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportUrls<
  TError = Exclude<Awaited<ReturnType<typeof client.import_urls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.import_urls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.import_urls.post>[0]
            options?: Parameters<typeof client.import_urls.post>[1]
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
  const mutationDefaults = getPostImportUrlsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportsQueryKey() {
  return ['imports', '/imports'] as const
}

export function getImportsQueryOptions(options?: Parameters<typeof client.imports.get>[0]) {
  return {
    queryKey: getImportsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImports<
  TData = Extract<Awaited<ReturnType<typeof client.imports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.imports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.imports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.imports.get>>, { error: null }>['data'],
          ReturnType<typeof getImportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImportsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportsMutationKey() {
  return ['imports', '/imports', 'POST'] as const
}

export function getPostImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.imports.post>[0]
      options?: Parameters<typeof client.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImports<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.imports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.imports.post>[0]
            options?: Parameters<typeof client.imports.post>[1]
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
  const mutationDefaults = getPostImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports>[0]>,
) {
  return ['imports', '/imports/{id}', toValue(params)] as const
}

export function getImportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports>[0]>,
  options?: Parameters<ReturnType<typeof client.imports>['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .imports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .imports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLongpollQueryKey(options?: Parameters<typeof client.longpoll.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['longpoll', '/longpoll', keyArgs] as const
}

export function getLongpollQueryOptions(options?: Parameters<typeof client.longpoll.get>[0]) {
  return {
    queryKey: getLongpollQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.longpoll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLongpoll<
  TData = Extract<Awaited<ReturnType<typeof client.longpoll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.longpoll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.longpoll.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.longpoll.get>>, { error: null }>['data'],
          ReturnType<typeof getLongpollQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.longpoll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLongpollQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.longpoll.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMembersQueryKey(options?: Parameters<typeof client.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members', keyArgs] as const
}

export function getMembersQueryOptions(options?: Parameters<typeof client.members.get>[0]) {
  return {
    queryKey: getMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMembers<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
          ReturnType<typeof getMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.members.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
) {
  return ['messages', '/messages/{id}', toValue(params)] as const
}

export function getMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMessagesIdMutationKey() {
  return ['messages', '/messages/{id}', 'PUT'] as const
}

export function getPutMessagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMessagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['put']>[1]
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
  const mutationDefaults = getPutMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesIdMutationKey() {
  return ['messages', '/messages/{id}', 'POST'] as const
}

export function getPostMessagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['post']>[1]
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
  const mutationDefaults = getPostMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMessagesIdMutationKey() {
  return ['messages', '/messages/{id}', 'DELETE'] as const
}

export function getDeleteMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesIdActionMutationKey() {
  return ['messages', '/messages/{id}/action', 'POST'] as const
}

export function getPostMessagesIdActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['action']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['action']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['action']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['action']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['action']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['action']['post']>[1]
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
  const mutationDefaults = getPostMessagesIdActionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesIdCommitMutationKey() {
  return ['messages', '/messages/{id}/commit', 'POST'] as const
}

export function getPostMessagesIdCommitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['commit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messages>['commit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['commit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesIdCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesIdCommit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['commit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.messages>['commit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['commit']['post']>[1]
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
  const mutationDefaults = getPostMessagesIdCommitMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesIdReactionMutationKey() {
  return ['messages', '/messages/{id}/reaction', 'POST'] as const
}

export function getPostMessagesIdReactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['reaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['reaction']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['reaction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesIdReactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).reaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesIdReaction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['reaction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['reaction']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['reaction']['post']>[1]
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
  const mutationDefaults = getPostMessagesIdReactionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMessagesIdReactionTypeMutationKey() {
  return ['messages', '/messages/{id}/reaction/{type}', 'DELETE'] as const
}

export function getDeleteMessagesIdReactionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.messages>['reaction']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagesIdReactionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .messages(toValue(params))
        .reaction(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagesIdReactionType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.messages>['reaction']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.messages>['reaction']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteMessagesIdReactionTypeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesIdReactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['reactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{id}/reactions', toValue(params), keyArgs] as const
}

export function getMessagesIdReactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['reactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesIdReactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .reactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesIdReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesIdReactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['reactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesIdReactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .reactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMessagesIdTranslateMutationKey() {
  return ['messages', '/messages/{id}/translate', 'POST'] as const
}

export function getPostMessagesIdTranslateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['translate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['translate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['translate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['translate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesIdTranslateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).translate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesIdTranslate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['translate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['translate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['translate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['translate']['post']>[1]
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
  const mutationDefaults = getPostMessagesIdTranslateMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesParentIdRepliesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['replies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{parent_id}/replies', toValue(params), keyArgs] as const
}

export function getMessagesParentIdRepliesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['replies']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesParentIdRepliesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesParentIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['replies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['replies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['replies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesParentIdRepliesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesParentIdRepliesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .replies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModerationBanMutationKey() {
  return ['moderation', '/moderation/ban', 'POST'] as const
}

export function getPostModerationBanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.ban.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.ban.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.ban.post>[0]
      options?: Parameters<typeof client.moderation.ban.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.ban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationBan<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.ban.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.moderation.ban.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.ban.post>[0]
            options?: Parameters<typeof client.moderation.ban.post>[1]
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
  const mutationDefaults = getPostModerationBanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteModerationBanMutationKey() {
  return ['moderation', '/moderation/ban', 'DELETE'] as const
}

export function getDeleteModerationBanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.ban.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.ban.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.ban.delete>[0]
      options?: Parameters<typeof client.moderation.ban.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModerationBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.ban.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModerationBan<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.ban.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.ban.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.ban.delete>[0]
            options?: Parameters<typeof client.moderation.ban.delete>[1]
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
  const mutationDefaults = getDeleteModerationBanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationFlagMutationKey() {
  return ['moderation', '/moderation/flag', 'POST'] as const
}

export function getPostModerationFlagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.flag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.flag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.flag.post>[0]
      options?: Parameters<typeof client.moderation.flag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationFlagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.flag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationFlag<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.flag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.moderation.flag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.flag.post>[0]
            options?: Parameters<typeof client.moderation.flag.post>[1]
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
  const mutationDefaults = getPostModerationFlagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationFlagsMessageQueryKey(
  options?: Parameters<typeof client.moderation.flags.message.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/flags/message', keyArgs] as const
}

export function getModerationFlagsMessageQueryOptions(
  options?: Parameters<typeof client.moderation.flags.message.get>[0],
) {
  return {
    queryKey: getModerationFlagsMessageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.flags.message.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationFlagsMessage<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.flags.message.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.flags.message.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.flags.message.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.flags.message.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationFlagsMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.moderation.flags.message.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationFlagsMessageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.flags.message.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModerationMuteMutationKey() {
  return ['moderation', '/moderation/mute', 'POST'] as const
}

export function getPostModerationMuteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.mute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.mute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.mute.post>[0]
      options?: Parameters<typeof client.moderation.mute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationMute<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.mute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.moderation.mute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.mute.post>[0]
            options?: Parameters<typeof client.moderation.mute.post>[1]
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
  const mutationDefaults = getPostModerationMuteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationMuteChannelMutationKey() {
  return ['moderation', '/moderation/mute/channel', 'POST'] as const
}

export function getPostModerationMuteChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.mute.channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.mute.channel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.mute.channel.post>[0]
      options?: Parameters<typeof client.moderation.mute.channel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationMuteChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.mute.channel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationMuteChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.mute.channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.mute.channel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.mute.channel.post>[0]
            options?: Parameters<typeof client.moderation.mute.channel.post>[1]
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
  const mutationDefaults = getPostModerationMuteChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationUnflagMutationKey() {
  return ['moderation', '/moderation/unflag', 'POST'] as const
}

export function getPostModerationUnflagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unflag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.unflag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.unflag.post>[0]
      options?: Parameters<typeof client.moderation.unflag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationUnflagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.unflag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationUnflag<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unflag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.unflag.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.unflag.post>[0]
            options?: Parameters<typeof client.moderation.unflag.post>[1]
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
  const mutationDefaults = getPostModerationUnflagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationUnmuteMutationKey() {
  return ['moderation', '/moderation/unmute', 'POST'] as const
}

export function getPostModerationUnmuteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unmute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.unmute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.unmute.post>[0]
      options?: Parameters<typeof client.moderation.unmute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationUnmuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.unmute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationUnmute<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unmute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.unmute.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.unmute.post>[0]
            options?: Parameters<typeof client.moderation.unmute.post>[1]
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
  const mutationDefaults = getPostModerationUnmuteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationUnmuteChannelMutationKey() {
  return ['moderation', '/moderation/unmute/channel', 'POST'] as const
}

export function getPostModerationUnmuteChannelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.unmute.channel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.unmute.channel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.unmute.channel.post>[0]
      options?: Parameters<typeof client.moderation.unmute.channel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationUnmuteChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.unmute.channel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationUnmuteChannel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.unmute.channel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.unmute.channel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.unmute.channel.post>[0]
            options?: Parameters<typeof client.moderation.unmute.channel.post>[1]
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
  const mutationDefaults = getPostModerationUnmuteChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOgQueryKey(options?: Parameters<typeof client.og.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['og', '/og', keyArgs] as const
}

export function getOgQueryOptions(options?: Parameters<typeof client.og.get>[0]) {
  return {
    queryKey: getOgQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.og.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOg<
  TData = Extract<Awaited<ReturnType<typeof client.og.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.og.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.og.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.og.get>>, { error: null }>['data'],
          ReturnType<typeof getOgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.og.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.og.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPermissionsQueryKey() {
  return ['permissions', '/permissions'] as const
}

export function getPermissionsQueryOptions(options?: Parameters<typeof client.permissions.get>[0]) {
  return {
    queryKey: getPermissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          ReturnType<typeof getPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPermissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.permissions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPermissionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.permissions>[0]>,
) {
  return ['permissions', '/permissions/{id}', toValue(params)] as const
}

export function getPermissionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.permissions>[0]>,
  options?: Parameters<ReturnType<typeof client.permissions>['get']>[0],
) {
  return {
    queryKey: computed(() => getPermissionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .permissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePermissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.permissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPermissionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPermissionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .permissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPushProvidersQueryKey() {
  return ['push_providers', '/push_providers'] as const
}

export function getPushProvidersQueryOptions(
  options?: Parameters<typeof client.push_providers.get>[0],
) {
  return {
    queryKey: getPushProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.push_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePushProviders<
  TData = Extract<Awaited<ReturnType<typeof client.push_providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.push_providers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.push_providers.get>>, { error: null }>['data'],
          ReturnType<typeof getPushProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPushProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.push_providers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPushProvidersMutationKey() {
  return ['push_providers', '/push_providers', 'POST'] as const
}

export function getPostPushProvidersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.push_providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.push_providers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.push_providers.post>[0]
      options?: Parameters<typeof client.push_providers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push_providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.push_providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.push_providers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.push_providers.post>[0]
            options?: Parameters<typeof client.push_providers.post>[1]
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
  const mutationDefaults = getPostPushProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePushProvidersTypeNameMutationKey() {
  return ['push_providers', '/push_providers/{type}/{name}', 'DELETE'] as const
}

export function getDeletePushProvidersTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.push_providers>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.push_providers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.push_providers>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.push_providers>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.push_providers>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.push_providers>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePushProvidersTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .push_providers(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePushProvidersTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.push_providers>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.push_providers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.push_providers>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.push_providers>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.push_providers>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.push_providers>>['delete']>[1]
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
  const mutationDefaults = getDeletePushProvidersTypeNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryBannedUsersQueryKey(
  options?: Parameters<typeof client.query_banned_users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_banned_users', '/query_banned_users', keyArgs] as const
}

export function getQueryBannedUsersQueryOptions(
  options?: Parameters<typeof client.query_banned_users.get>[0],
) {
  return {
    queryKey: getQueryBannedUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query_banned_users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryBannedUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.query_banned_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_banned_users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.query_banned_users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.query_banned_users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryBannedUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query_banned_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryBannedUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query_banned_users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRateLimitsQueryKey(options?: Parameters<typeof client.rate_limits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate_limits', '/rate_limits', keyArgs] as const
}

export function getRateLimitsQueryOptions(options?: Parameters<typeof client.rate_limits.get>[0]) {
  return {
    queryKey: getRateLimitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rate_limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRateLimits<
  TData = Extract<Awaited<ReturnType<typeof client.rate_limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rate_limits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rate_limits.get>>, { error: null }>['data'],
          ReturnType<typeof getRateLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRateLimitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rate_limits.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipientsQueryKey(options?: Parameters<typeof client.recipients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipients', '/recipients', keyArgs] as const
}

export function getRecipientsQueryOptions(options?: Parameters<typeof client.recipients.get>[0]) {
  return {
    queryKey: getRecipientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipients<
  TData = Extract<Awaited<ReturnType<typeof client.recipients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipients.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipients.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRolesQueryKey() {
  return ['roles', '/roles'] as const
}

export function getRolesQueryOptions(options?: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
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
  const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRolesNameMutationKey() {
  return ['roles', '/roles/{name}', 'DELETE'] as const
}

export function getDeleteRolesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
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
  const mutationDefaults = getDeleteRolesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchQueryKey(options?: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options?: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSegmentsQueryKey(options?: Parameters<typeof client.segments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments', keyArgs] as const
}

export function getSegmentsQueryOptions(options?: Parameters<typeof client.segments.get>[0]) {
  return {
    queryKey: getSegmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          ReturnType<typeof getSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSegmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.segments.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSegmentsMutationKey() {
  return ['segments', '/segments', 'POST'] as const
}

export function getPostSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.segments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.segments.post>[0]
      options?: Parameters<typeof client.segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.segments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.segments.post>[0]
            options?: Parameters<typeof client.segments.post>[1]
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
  const mutationDefaults = getPostSegmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSegmentsIdMutationKey() {
  return ['segments', '/segments/{id}', 'PUT'] as const
}

export function getPutSegmentsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.segments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.segments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.segments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSegmentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.segments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.segments>['put']>[1]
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
  const mutationDefaults = getPutSegmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSegmentsIdMutationKey() {
  return ['segments', '/segments/{id}', 'DELETE'] as const
}

export function getDeleteSegmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.segments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.segments>['delete']>[1]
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
  const mutationDefaults = getDeleteSegmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncMutationKey() {
  return ['sync', '/sync', 'POST'] as const
}

export function getPostSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.post>[0]
      options?: Parameters<typeof client.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSync<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.post>[0]
            options?: Parameters<typeof client.sync.post>[1]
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
  const mutationDefaults = getPostSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return ['tasks', '/tasks/{id}', toValue(params)] as const
}

export function getTasksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersMutationKey() {
  return ['users', '/users', 'PATCH'] as const
}

export function getPatchUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.patch>[0]
      options?: Parameters<typeof client.users.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.patch>[0]
            options?: Parameters<typeof client.users.patch>[1]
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
  const mutationDefaults = getPatchUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersDeactivateMutationKey() {
  return ['users', '/users/deactivate', 'POST'] as const
}

export function getPostUsersDeactivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.deactivate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.deactivate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.deactivate.post>[0]
      options?: Parameters<typeof client.users.deactivate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersDeactivate<
  TError = Exclude<Awaited<ReturnType<typeof client.users.deactivate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.deactivate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.deactivate.post>[0]
            options?: Parameters<typeof client.users.deactivate.post>[1]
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
  const mutationDefaults = getPostUsersDeactivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersDeleteMutationKey() {
  return ['users', '/users/delete', 'POST'] as const
}

export function getPostUsersDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.delete.post>[0]
      options?: Parameters<typeof client.users.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.users.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.delete.post>[0]
            options?: Parameters<typeof client.users.delete.post>[1]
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
  const mutationDefaults = getPostUsersDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersReactivateMutationKey() {
  return ['users', '/users/reactivate', 'POST'] as const
}

export function getPostUsersReactivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.reactivate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.reactivate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.reactivate.post>[0]
      options?: Parameters<typeof client.users.reactivate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersReactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.reactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersReactivate<
  TError = Exclude<Awaited<ReturnType<typeof client.users.reactivate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.reactivate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.reactivate.post>[0]
            options?: Parameters<typeof client.users.reactivate.post>[1]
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
  const mutationDefaults = getPostUsersReactivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersRestoreMutationKey() {
  return ['users', '/users/restore', 'POST'] as const
}

export function getPostUsersRestoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.restore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.restore.post>[0]
      options?: Parameters<typeof client.users.restore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.users.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.restore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.restore.post>[0]
            options?: Parameters<typeof client.users.restore.post>[1]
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
  const mutationDefaults = getPostUsersRestoreMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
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
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdDeactivateMutationKey() {
  return ['users', '/users/{user_id}/deactivate', 'POST'] as const
}

export function getPostUsersUserIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['deactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['deactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['deactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['deactivate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['deactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['deactivate']['post']>[1]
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
  const mutationDefaults = getPostUsersUserIdDeactivateMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdEventMutationKey() {
  return ['users', '/users/{user_id}/event', 'POST'] as const
}

export function getPostUsersUserIdEventMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['event']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['event']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['event']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['event']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).event.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdEvent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['event']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['event']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['event']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['event']['post']>[1]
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
  const mutationDefaults = getPostUsersUserIdEventMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/export', toValue(params)] as const
}

export function getUsersUserIdExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdExportQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['export']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdExportQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdReactivateMutationKey() {
  return ['users', '/users/{user_id}/reactivate', 'POST'] as const
}

export function getPostUsersUserIdReactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdReactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).reactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdReactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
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
  const mutationDefaults = getPostUsersUserIdReactivateMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
