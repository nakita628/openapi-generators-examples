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

export function getAppsKey() {
  return ['apps'] as const
}

export function getAudiencesKey() {
  return ['audiences'] as const
}

export function getAutocompletesKey() {
  return ['autocompletes'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getIndustriesKey() {
  return ['industries'] as const
}

export function getMarkdownKey() {
  return ['markdown'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getPositionsKey() {
  return ['positions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions(options?: Parameters<typeof client.apps.get>[0]) {
  return {
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.get({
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

export function getAppsIDQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return ['apps', '/apps/{ID}', toValue(params)] as const
}

export function getAppsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudiencesQueryKey(options?: Parameters<typeof client.audiences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audiences', '/audiences', keyArgs] as const
}

export function getAudiencesQueryOptions(options?: Parameters<typeof client.audiences.get>[0]) {
  return {
    queryKey: getAudiencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          ReturnType<typeof getAudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAudiencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.audiences.get({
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

export function getAudiencesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
) {
  return ['audiences', '/audiences/{ID}', toValue(params)] as const
}

export function getAudiencesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: Parameters<ReturnType<typeof client.audiences>['get']>[0],
) {
  return {
    queryKey: computed(() => getAudiencesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .audiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudiencesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudiencesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudiencesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .audiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAudiencesIDMembershipsMutationKey() {
  return ['audiences', '/audiences/{ID}/memberships', 'POST'] as const
}

export function getPostAudiencesIDMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audiences>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.audiences>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudiencesIDMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .audiences(toValue(params))
        .memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudiencesIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.audiences>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.audiences>['memberships']['post']>[1]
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
  const mutationDefaults = getPostAudiencesIDMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getAutocompletesQueryKey(options?: Parameters<typeof client.autocompletes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocompletes', '/autocompletes', keyArgs] as const
}

export function getAutocompletesQueryOptions(
  options?: Parameters<typeof client.autocompletes.get>[0],
) {
  return {
    queryKey: getAutocompletesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.autocompletes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutocompletes<
  TData = Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocompletes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
          ReturnType<typeof getAutocompletesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocompletes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutocompletesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.autocompletes.get({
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

export function getPostConversationsSchedulesMutationKey() {
  return ['conversations', '/conversations/schedules', 'POST'] as const
}

export function getPostConversationsSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.schedules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.schedules.post>[0]
      options?: Parameters<typeof client.conversations.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.schedules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.schedules.post>[0]
            options?: Parameters<typeof client.conversations.schedules.post>[1]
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
  const mutationDefaults = getPostConversationsSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsSearchesMutationKey() {
  return ['conversations', '/conversations/searches', 'POST'] as const
}

export function getPostConversationsSearchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.searches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.searches.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.searches.post>[0]
      options?: Parameters<typeof client.conversations.searches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.searches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsSearches<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.searches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.searches.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.searches.post>[0]
            options?: Parameters<typeof client.conversations.searches.post>[1]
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
  const mutationDefaults = getPostConversationsSearchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsStatusesQueryKey(
  options?: Parameters<typeof client.conversations.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/statuses', keyArgs] as const
}

export function getConversationsStatusesQueryOptions(
  options?: Parameters<typeof client.conversations.statuses.get>[0],
) {
  return {
    queryKey: getConversationsStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.statuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.statuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.statuses.get({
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

export function getConversationsIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{ID}', toValue(params)] as const
}

export function getConversationsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsIDMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{ID}/messages', toValue(params), keyArgs] as const
}

export function getConversationsIDMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsIDMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsIDMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsIDMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsIDMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsIDMessagesMutationKey() {
  return ['conversations', '/conversations/{ID}/messages', 'POST'] as const
}

export function getPostConversationsIDMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsIDMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['messages']['post']>[1]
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
  const mutationDefaults = getPostConversationsIDMessagesMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsIDSchedulesMutationKey() {
  return ['conversations', '/conversations/{ID}/schedules', 'POST'] as const
}

export function getPostConversationsIDSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['schedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsIDSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['schedules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['schedules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['schedules']['post']>[1]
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
  const mutationDefaults = getPostConversationsIDSchedulesMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsIDSearchesMutationKey() {
  return ['conversations', '/conversations/{ID}/searches', 'POST'] as const
}

export function getPostConversationsIDSearchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['searches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['searches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['searches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['searches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsIDSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .searches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsIDSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['searches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['searches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['searches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['searches']['post']>[1]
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
  const mutationDefaults = getPostConversationsIDSearchesMutationOptions<TError, TOnMutateResult>(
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

export function getConversationsIDStatusesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{ID}/statuses', toValue(params)] as const
}

export function getConversationsIDStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['statuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsIDStatusesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsIDStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsIDStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsIDStatusesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .statuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchConversationsIDStatusesMutationKey() {
  return ['conversations', '/conversations/{ID}/statuses', 'PATCH'] as const
}

export function getPatchConversationsIDStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['statuses']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['statuses']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConversationsIDStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .statuses.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConversationsIDStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations>['statuses']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.conversations>['statuses']['patch']>[1]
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
  const mutationDefaults = getPatchConversationsIDStatusesMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions(options?: Parameters<typeof client.groups.get>[0]) {
  return {
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.get({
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

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupsMessagesMetadataFiltersMutationKey() {
  return ['groups', '/groups/messages/metadata/filters', 'POST'] as const
}

export function getPostGroupsMessagesMetadataFiltersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.messages.metadata.filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.groups.messages.metadata.filters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.groups.messages.metadata.filters.post>[0]
      options?: Parameters<typeof client.groups.messages.metadata.filters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMessagesMetadataFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.messages.metadata.filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsMessagesMetadataFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.messages.metadata.filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.messages.metadata.filters.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.groups.messages.metadata.filters.post>[0]
            options?: Parameters<typeof client.groups.messages.metadata.filters.post>[1]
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
  const mutationDefaults = getPostGroupsMessagesMetadataFiltersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsMessagesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
) {
  return ['groups', '/groups/messages/{ID}', toValue(params)] as const
}

export function getGroupsMessagesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.groups.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsMessagesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsMessagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsMessagesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsMessagesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGroupsMessagesIDMutationKey() {
  return ['groups', '/groups/messages/{ID}', 'DELETE'] as const
}

export function getDeleteGroupsMessagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsMessagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsMessagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteGroupsMessagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsMessagesIDMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/messages/{ID}/metadata', toValue(params), keyArgs] as const
}

export function getGroupsMessagesIDMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsMessagesIDMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .messages(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsMessagesIDMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsMessagesIDMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsMessagesIDMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .messages(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsMessagesIDMetadataMutationKey() {
  return ['groups', '/groups/messages/{ID}/metadata', 'POST'] as const
}

export function getPostGroupsMessagesIDMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups.messages>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMessagesIDMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups
        .messages(toValue(params))
        .metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsMessagesIDMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups.messages>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['post']>[1]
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
  const mutationDefaults = getPostGroupsMessagesIDMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsMessagesIDMetadataCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
) {
  return ['groups', '/groups/messages/{ID}/metadata/collections', toValue(params)] as const
}

export function getGroupsMessagesIDMetadataCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: Parameters<
    ReturnType<typeof client.groups.messages>['metadata']['collections']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGroupsMessagesIDMetadataCollectionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .messages(toValue(params))
        .metadata.collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsMessagesIDMetadataCollections<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.groups.messages>['metadata']['collections']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.groups.messages>['metadata']['collections']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.groups.messages>['metadata']['collections']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.groups.messages>['metadata']['collections']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsMessagesIDMetadataCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.groups.messages>['metadata']['collections']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsMessagesIDMetadataCollectionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .messages(toValue(params))
          .metadata.collections.get({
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

export function getPostGroupsSchedulesMutationKey() {
  return ['groups', '/groups/schedules', 'POST'] as const
}

export function getPostGroupsSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.schedules.post>[0]
      options?: Parameters<typeof client.groups.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.schedules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.groups.schedules.post>[0]
            options?: Parameters<typeof client.groups.schedules.post>[1]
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
  const mutationDefaults = getPostGroupsSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsStatusesQueryKey(
  options?: Parameters<typeof client.groups.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/statuses', keyArgs] as const
}

export function getGroupsStatusesQueryOptions(
  options?: Parameters<typeof client.groups.statuses.get>[0],
) {
  return {
    queryKey: getGroupsStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsStatuses<
  TData = Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.statuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.statuses.get({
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

export function getGroupsIDQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return ['groups', '/groups/{ID}', toValue(params)] as const
}

export function getGroupsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchGroupsIDMutationKey() {
  return ['groups', '/groups/{ID}', 'PATCH'] as const
}

export function getPatchGroupsIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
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
  const mutationDefaults = getPatchGroupsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsIDMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{ID}/memberships', toValue(params), keyArgs] as const
}

export function getGroupsIDMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIDMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsIDMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIDMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIDMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsIDMembershipsMutationKey() {
  return ['groups', '/groups/{ID}/memberships', 'POST'] as const
}

export function getPostGroupsIDMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIDMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['memberships']['post']>[1]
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
  const mutationDefaults = getPostGroupsIDMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteGroupsIDMembershipsMutationKey() {
  return ['groups', '/groups/{ID}/memberships', 'DELETE'] as const
}

export function getDeleteGroupsIDMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['memberships']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['memberships']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIDMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).memberships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['memberships']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['memberships']['delete']>[1]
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
  const mutationDefaults = getDeleteGroupsIDMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchGroupsIDMembershipsMutationKey() {
  return ['groups', '/groups/{ID}/memberships', 'PATCH'] as const
}

export function getPatchGroupsIDMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsIDMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).memberships.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[1]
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
  const mutationDefaults = getPatchGroupsIDMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsIDMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{ID}/messages', toValue(params), keyArgs] as const
}

export function getGroupsIDMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIDMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsIDMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIDMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIDMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsIDMessagesMutationKey() {
  return ['groups', '/groups/{ID}/messages', 'POST'] as const
}

export function getPostGroupsIDMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIDMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['messages']['post']>[1]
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
  const mutationDefaults = getPostGroupsIDMessagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupsIDSchedulesMutationKey() {
  return ['groups', '/groups/{ID}/schedules', 'POST'] as const
}

export function getPostGroupsIDSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['schedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIDSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['schedules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['schedules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['schedules']['post']>[1]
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
  const mutationDefaults = getPostGroupsIDSchedulesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsIDStatusesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
) {
  return ['groups', '/groups/{ID}/statuses', toValue(params)] as const
}

export function getGroupsIDStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['statuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIDStatusesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsIDStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIDStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIDStatusesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .statuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndustriesQueryKey() {
  return ['industries', '/industries'] as const
}

export function getIndustriesQueryOptions(options?: Parameters<typeof client.industries.get>[0]) {
  return {
    queryKey: getIndustriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.industries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndustries<
  TData = Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.industries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
          ReturnType<typeof getIndustriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.industries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndustriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.industries.get({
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

export function getPostMarkdownMutationKey() {
  return ['markdown', '/markdown', 'POST'] as const
}

export function getPostMarkdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.markdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.markdown.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.markdown.post>[0]
      options?: Parameters<typeof client.markdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarkdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.markdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarkdown<
  TError = Exclude<Awaited<ReturnType<typeof client.markdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.markdown.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.markdown.post>[0]
            options?: Parameters<typeof client.markdown.post>[1]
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
  const mutationDefaults = getPostMarkdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarkdownEmoticonsQueryKey() {
  return ['markdown', '/markdown/emoticons'] as const
}

export function getMarkdownEmoticonsQueryOptions(
  options?: Parameters<typeof client.markdown.emoticons.get>[0],
) {
  return {
    queryKey: getMarkdownEmoticonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.markdown.emoticons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarkdownEmoticons<
  TData = Extract<
    Awaited<ReturnType<typeof client.markdown.emoticons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markdown.emoticons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.markdown.emoticons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.markdown.emoticons.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMarkdownEmoticonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.markdown.emoticons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarkdownEmoticonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.markdown.emoticons.get({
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

export function getPostMessagesMetadataFiltersMutationKey() {
  return ['messages', '/messages/metadata/filters', 'POST'] as const
}

export function getPostMessagesMetadataFiltersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messages.metadata.filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messages.metadata.filters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messages.metadata.filters.post>[0]
      options?: Parameters<typeof client.messages.metadata.filters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMetadataFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.metadata.filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesMetadataFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messages.metadata.filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.metadata.filters.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messages.metadata.filters.post>[0]
            options?: Parameters<typeof client.messages.metadata.filters.post>[1]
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
  const mutationDefaults = getPostMessagesMetadataFiltersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
) {
  return ['messages', '/messages/{ID}', toValue(params)] as const
}

export function getMessagesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesID<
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
          ReturnType<typeof getMessagesIDQueryKey>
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
      queryKey: computed(() => getMessagesIDQueryKey(params)),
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

export function getMessagesIDMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{ID}/metadata', toValue(params), keyArgs] as const
}

export function getMessagesIDMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesIDMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesIDMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesIDMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesIDMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMessagesIDMetadataMutationKey() {
  return ['messages', '/messages/{ID}/metadata', 'POST'] as const
}

export function getPostMessagesIDMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesIDMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(toValue(params)).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesIDMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['metadata']['post']>[1]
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
  const mutationDefaults = getPostMessagesIDMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesIDMetadataCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
) {
  return ['messages', '/messages/{ID}/metadata/collections', toValue(params)] as const
}

export function getMessagesIDMetadataCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['metadata']['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesIDMetadataCollectionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .metadata.collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesIDMetadataCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messages>['metadata']['collections']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.messages>['metadata']['collections']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.messages>['metadata']['collections']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesIDMetadataCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['metadata']['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesIDMetadataCollectionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .metadata.collections.get({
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

export function getPostPositionsMutationKey() {
  return ['positions', '/positions', 'POST'] as const
}

export function getPostPositionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.positions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.positions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.positions.post>[0]
      options?: Parameters<typeof client.positions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.positions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPositions<
  TError = Exclude<Awaited<ReturnType<typeof client.positions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.positions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.positions.post>[0]
            options?: Parameters<typeof client.positions.post>[1]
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
  const mutationDefaults = getPostPositionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePositionsIDMutationKey() {
  return ['positions', '/positions/{ID}', 'DELETE'] as const
}

export function getDeletePositionsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.positions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.positions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.positions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.positions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePositionsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.positions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePositionsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.positions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.positions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.positions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.positions>['delete']>[1]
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
  const mutationDefaults = getDeletePositionsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPositionsIDMutationKey() {
  return ['positions', '/positions/{ID}', 'PATCH'] as const
}

export function getPatchPositionsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.positions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.positions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.positions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.positions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.positions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPositionsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.positions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPositionsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.positions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.positions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.positions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.positions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.positions>['patch']>[1]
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
  const mutationDefaults = getPatchPositionsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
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

export function getPostUsersInvitesMutationKey() {
  return ['users', '/users/invites', 'POST'] as const
}

export function getPostUsersInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.invites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.invites.post>[0]
      options?: Parameters<typeof client.users.invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.invites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.invites.post>[0]
            options?: Parameters<typeof client.users.invites.post>[1]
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
  const mutationDefaults = getPostUsersInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMetadataFiltersMutationKey() {
  return ['users', '/users/metadata/filters', 'POST'] as const
}

export function getPostUsersMetadataFiltersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.metadata.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.metadata.filters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.metadata.filters.post>[0]
      options?: Parameters<typeof client.users.metadata.filters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMetadataFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.metadata.filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMetadataFilters<
  TError = Exclude<Awaited<ReturnType<typeof client.users.metadata.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.metadata.filters.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.metadata.filters.post>[0]
            options?: Parameters<typeof client.users.metadata.filters.post>[1]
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
  const mutationDefaults = getPostUsersMetadataFiltersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersNearbyQueryKey(options?: Parameters<typeof client.users.nearby.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/nearby', keyArgs] as const
}

export function getUsersNearbyQueryOptions(
  options?: Parameters<typeof client.users.nearby.get>[0],
) {
  return {
    queryKey: getUsersNearbyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.nearby.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersNearby<
  TData = Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.nearby.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersNearbyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.nearby.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersNearbyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.nearby.get({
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

export function getPostUsersSearchesMutationKey() {
  return ['users', '/users/searches', 'POST'] as const
}

export function getPostUsersSearchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.searches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.searches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.searches.post>[0]
      options?: Parameters<typeof client.users.searches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.searches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSearches<
  TError = Exclude<Awaited<ReturnType<typeof client.users.searches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.searches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.searches.post>[0]
            options?: Parameters<typeof client.users.searches.post>[1]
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
  const mutationDefaults = getPostUsersSearchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIDQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return ['users', '/users/{ID}', toValue(params)] as const
}

export function getUsersIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIDGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{ID}/groups', toValue(params)] as const
}

export function getUsersIDGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIDGroupsMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['groups']['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ID}/groups/messages', toValue(params), keyArgs] as const
}

export function getUsersIDGroupsMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['groups']['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDGroupsMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .groups.messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIDGroupsMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDGroupsMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['groups']['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDGroupsMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .groups.messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersIDMessagesMutationKey() {
  return ['users', '/users/{ID}/messages', 'POST'] as const
}

export function getPostUsersIDMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIDMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['messages']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['messages']['post']>[1]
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
  const mutationDefaults = getPostUsersIDMessagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIDMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ID}/metadata', toValue(params), keyArgs] as const
}

export function getUsersIDMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIDMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersIDMetadataMutationKey() {
  return ['users', '/users/{ID}/metadata', 'POST'] as const
}

export function getPostUsersIDMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIDMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIDMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['metadata']['post']>[1]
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
  const mutationDefaults = getPostUsersIDMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIDMetadataCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{ID}/metadata/collections', toValue(params)] as const
}

export function getUsersIDMetadataCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['metadata']['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDMetadataCollectionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .metadata.collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIDMetadataCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDMetadataCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['metadata']['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDMetadataCollectionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .metadata.collections.get({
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

export function getUsersIDPositionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ID}/positions', toValue(params), keyArgs] as const
}

export function getUsersIDPositionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['positions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDPositionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIDPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['positions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDPositionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .positions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIDSynergiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{ID}/synergies', toValue(params)] as const
}

export function getUsersIDSynergiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['synergies']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIDSynergiesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .synergies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIDSynergies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIDSynergiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['synergies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIDSynergiesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .synergies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchUsersIDSynergiesMutationKey() {
  return ['users', '/users/{ID}/synergies', 'PATCH'] as const
}

export function getPatchUsersIDSynergiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['synergies']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['synergies']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersIDSynergiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).synergies.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersIDSynergies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['patch']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['synergies']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['synergies']['patch']>[1]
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
  const mutationDefaults = getPatchUsersIDSynergiesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users/~'] as const
}

export function getUsersQueryOptions(options?: Parameters<(typeof client.users)['~']['get']>[0]) {
  return {
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users['~'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['~']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['~']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users['~'].get({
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

export function getPatchUsersMutationKey() {
  return ['users', '/users/~', 'PATCH'] as const
}

export function getPatchUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['~']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.users)['~']['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['~']['patch']>[0]
      options?: Parameters<(typeof client.users)['~']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['~'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['~']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users)['~']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.users)['~']['patch']>[0]
            options?: Parameters<(typeof client.users)['~']['patch']>[1]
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

export function getWebhooksQueryKey() {
  return ['webhooks', '/webhooks'] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksIDMutationKey() {
  return ['webhooks', '/webhooks/{ID}', 'DELETE'] as const
}

export function getDeleteWebhooksIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhooksIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
