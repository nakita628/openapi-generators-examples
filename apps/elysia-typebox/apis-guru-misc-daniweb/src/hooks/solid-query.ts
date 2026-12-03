import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsQueryKey>
  >({
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAppsIDQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{ID}', params] as const
}

export function getAppsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsIDQueryKey>
  >({
    queryKey: getAppsIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAudiencesQueryKey(options?: Parameters<typeof client.audiences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audiences', '/audiences', keyArgs] as const
}

export function getAudiencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(options?: Parameters<typeof client.audiences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAudiencesQueryKey>
  >({
    queryKey: getAudiencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAudiencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudiencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAudiencesIDQueryKey(params: Parameters<typeof client.audiences>[0]) {
  return ['audiences', '/audiences/{ID}', params] as const
}

export function getAudiencesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: Parameters<ReturnType<typeof client.audiences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudiencesIDQueryKey>
  >({
    queryKey: getAudiencesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .audiences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudiencesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.audiences>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudiencesIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudiencesIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.audiences>[0]) {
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
      const { data, error } = await client.audiences(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAudiencesIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.audiences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAudiencesIDMembershipsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutocompletesQueryKey(options?: Parameters<typeof client.autocompletes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocompletes', '/autocompletes', keyArgs] as const
}

export function getAutocompletesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocompletes.get>>['error'], null>,
>(options?: Parameters<typeof client.autocompletes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutocompletesQueryKey>
  >({
    queryKey: getAutocompletesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.autocompletes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutocompletes<
  TData = Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocompletes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.autocompletes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAutocompletesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocompletes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAutocompletesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostConversationsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsSchedulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostConversationsSearches<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.searches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsSearchesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConversationsStatusesQueryKey(
  options?: Parameters<typeof client.conversations.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/statuses', keyArgs] as const
}

export function getConversationsStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.statuses.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.statuses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.statuses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsStatusesQueryKey>
  >({
    queryKey: getConversationsStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConversationsStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.statuses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsStatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.statuses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsStatusesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConversationsIDQueryKey(params: Parameters<typeof client.conversations>[0]) {
  return ['conversations', '/conversations/{ID}', params] as const
}

export function getConversationsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsIDQueryKey>
  >({
    queryKey: getConversationsIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversationsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getConversationsIDMessagesQueryKey(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{ID}/messages', params, keyArgs] as const
}

export function getConversationsIDMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsIDMessagesQueryKey>
  >({
    queryKey: getConversationsIDMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversationsIDMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsIDMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsIDMessagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conversations>[0]) {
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
      const { data, error } = await client.conversations(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConversationsIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsIDMessagesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conversations>[0]) {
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
      const { data, error } = await client.conversations(params).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConversationsIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsIDSchedulesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conversations>[0]) {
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
      const { data, error } = await client.conversations(params).searches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConversationsIDSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['searches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsIDSearchesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConversationsIDStatusesQueryKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{ID}/statuses', params] as const
}

export function getConversationsIDStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsIDStatusesQueryKey>
  >({
    queryKey: getConversationsIDStatusesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversationsIDStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsIDStatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['statuses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsIDStatusesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conversations>[0]) {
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
      const { data, error } = await client.conversations(params).statuses.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchConversationsIDStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['statuses']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchConversationsIDStatusesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGroupsMessagesMetadataFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.groups.messages.metadata.filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsMessagesMetadataFiltersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsMessagesIDQueryKey(params: Parameters<typeof client.groups.messages>[0]) {
  return ['groups', '/groups/messages/{ID}', params] as const
}

export function getGroupsMessagesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.messages>[0],
  options?: Parameters<ReturnType<typeof client.groups.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsMessagesIDQueryKey>
  >({
    queryKey: getGroupsMessagesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsMessagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsMessagesIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.messages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsMessagesIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.groups.messages>[0]) {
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
      const { data, error } = await client.groups.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsMessagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsMessagesIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsMessagesIDMetadataQueryKey(
  params: Parameters<typeof client.groups.messages>[0],
  options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/messages/{ID}/metadata', params, keyArgs] as const
}

export function getGroupsMessagesIDMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.messages>[0],
  options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsMessagesIDMetadataQueryKey>
  >({
    queryKey: getGroupsMessagesIDMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .messages(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsMessagesIDMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsMessagesIDMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.messages>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsMessagesIDMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.groups.messages>[0]) {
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
      const { data, error } = await client.groups.messages(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsMessagesIDMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.messages>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsMessagesIDMetadataMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsMessagesIDMetadataCollectionsQueryKey(
  params: Parameters<typeof client.groups.messages>[0],
) {
  return ['groups', '/groups/messages/{ID}/metadata/collections', params] as const
}

export function getGroupsMessagesIDMetadataCollectionsQueryOptions<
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
  params: Parameters<typeof client.groups.messages>[0],
  options?: Parameters<
    ReturnType<typeof client.groups.messages>['metadata']['collections']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.groups.messages>['metadata']['collections']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsMessagesIDMetadataCollectionsQueryKey>
  >({
    queryKey: getGroupsMessagesIDMetadataCollectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .messages(params)
        .metadata.collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsMessagesIDMetadataCollections<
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
  params: () => Parameters<typeof client.groups.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getGroupsMessagesIDMetadataCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.groups.messages>['metadata']['collections']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsMessagesIDMetadataCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostGroupsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsSchedulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsStatusesQueryKey(
  options?: Parameters<typeof client.groups.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/statuses', keyArgs] as const
}

export function getGroupsStatusesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.statuses.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.statuses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsStatusesQueryKey>
  >({
    queryKey: getGroupsStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsStatuses<
  TData = Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.statuses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.statuses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsStatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.statuses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsStatusesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsIDQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{ID}', params] as const
}

export function getGroupsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIDQueryKey>
  >({
    queryKey: getGroupsIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchGroupsIDMutationKey() {
  return ['groups', '/groups/{ID}', 'PATCH'] as const
}

export function getPatchGroupsIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupsID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIDMembershipsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{ID}/memberships', params, keyArgs] as const
}

export function getGroupsIDMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIDMembershipsQueryKey>
  >({
    queryKey: getGroupsIDMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIDMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIDMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsIDMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsIDMembershipsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).memberships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsIDMembershipsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).memberships.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupsIDMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsIDMembershipsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIDMessagesQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{ID}/messages', params, keyArgs] as const
}

export function getGroupsIDMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIDMessagesQueryKey>
  >({
    queryKey: getGroupsIDMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIDMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIDMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsIDMessagesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsIDMessagesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.groups>[0]) {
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
      const { data, error } = await client.groups(params).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsIDSchedulesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIDStatusesQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{ID}/statuses', params] as const
}

export function getGroupsIDStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIDStatusesQueryKey>
  >({
    queryKey: getGroupsIDStatusesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIDStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['statuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIDStatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['statuses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsIDStatusesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIndustriesQueryKey() {
  return ['industries', '/industries'] as const
}

export function getIndustriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.industries.get>>['error'], null>,
>(options?: Parameters<typeof client.industries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndustriesQueryKey>
  >({
    queryKey: getIndustriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.industries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndustries<
  TData = Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.industries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.industries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndustriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.industries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndustriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMarkdown<
  TError = Exclude<Awaited<ReturnType<typeof client.markdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.markdown.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.markdown.post>[0]
            options?: Parameters<typeof client.markdown.post>[1]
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
    const mutationDefaults = getPostMarkdownMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMarkdownEmoticonsQueryKey() {
  return ['markdown', '/markdown/emoticons'] as const
}

export function getMarkdownEmoticonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.markdown.emoticons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markdown.emoticons.get>>['error'], null>,
>(options?: Parameters<typeof client.markdown.emoticons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.markdown.emoticons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarkdownEmoticonsQueryKey>
  >({
    queryKey: getMarkdownEmoticonsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.markdown.emoticons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarkdownEmoticons<
  TData = Extract<
    Awaited<ReturnType<typeof client.markdown.emoticons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markdown.emoticons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.markdown.emoticons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarkdownEmoticonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.markdown.emoticons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMarkdownEmoticonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMessagesMetadataFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messages.metadata.filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesMetadataFiltersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagesIDQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{ID}', params] as const
}

export function getMessagesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesIDQueryKey>
  >({
    queryKey: getMessagesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagesIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMessagesIDMetadataQueryKey(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{ID}/metadata', params, keyArgs] as const
}

export function getMessagesIDMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesIDMetadataQueryKey>
  >({
    queryKey: getMessagesIDMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagesIDMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesIDMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagesIDMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.messages>[0]) {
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
      const { data, error } = await client.messages(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesIDMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesIDMetadataMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagesIDMetadataCollectionsQueryKey(
  params: Parameters<typeof client.messages>[0],
) {
  return ['messages', '/messages/{ID}/metadata/collections', params] as const
}

export function getMessagesIDMetadataCollectionsQueryOptions<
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
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['metadata']['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['metadata']['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesIDMetadataCollectionsQueryKey>
  >({
    queryKey: getMessagesIDMetadataCollectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .metadata.collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagesIDMetadataCollections<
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
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.messages>['metadata']['collections']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesIDMetadataCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['metadata']['collections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagesIDMetadataCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPositions<
  TError = Exclude<Awaited<ReturnType<typeof client.positions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.positions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.positions.post>[0]
            options?: Parameters<typeof client.positions.post>[1]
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
    const mutationDefaults = getPostPositionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.positions>[0]) {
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
      const { data, error } = await client.positions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePositionsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.positions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePositionsIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.positions>[0]) {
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
      const { data, error } = await client.positions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPositionsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.positions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.positions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPositionsIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostUsersInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.invites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.invites.post>[0]
            options?: Parameters<typeof client.users.invites.post>[1]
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
    const mutationDefaults = getPostUsersInvitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUsersMetadataFilters<
  TError = Exclude<Awaited<ReturnType<typeof client.users.metadata.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersMetadataFiltersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersNearbyQueryKey(options?: Parameters<typeof client.users.nearby.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/nearby', keyArgs] as const
}

export function getUsersNearbyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.nearby.get>>['error'], null>,
>(options?: Parameters<typeof client.users.nearby.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersNearbyQueryKey>
  >({
    queryKey: getUsersNearbyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.nearby.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersNearby<
  TData = Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.nearby.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.nearby.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersNearbyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.nearby.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersNearbyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostUsersSearches<
  TError = Exclude<Awaited<ReturnType<typeof client.users.searches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.searches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.searches.post>[0]
            options?: Parameters<typeof client.users.searches.post>[1]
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
    const mutationDefaults = getPostUsersSearchesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIDQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{ID}', params] as const
}

export function getUsersIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDQueryKey>
  >({
    queryKey: getUsersIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersIDGroupsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{ID}/groups', params] as const
}

export function getUsersIDGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDGroupsQueryKey>
  >({
    queryKey: getUsersIDGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIDGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersIDGroupsMessagesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ID}/groups/messages', params, keyArgs] as const
}

export function getUsersIDGroupsMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDGroupsMessagesQueryKey>
  >({
    queryKey: getUsersIDGroupsMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .groups.messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIDGroupsMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDGroupsMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['groups']['messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIDGroupsMessagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIDMessagesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIDMetadataQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ID}/metadata', params, keyArgs] as const
}

export function getUsersIDMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDMetadataQueryKey>
  >({
    queryKey: getUsersIDMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIDMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIDMetadataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersIDMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIDMetadataMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIDMetadataCollectionsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{ID}/metadata/collections', params] as const
}

export function getUsersIDMetadataCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['metadata']['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDMetadataCollectionsQueryKey>
  >({
    queryKey: getUsersIDMetadataCollectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .metadata.collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIDMetadataCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDMetadataCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['metadata']['collections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIDMetadataCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersIDPositionsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ID}/positions', params, keyArgs] as const
}

export function getUsersIDPositionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['positions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDPositionsQueryKey>
  >({
    queryKey: getUsersIDPositionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIDPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['positions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDPositionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['positions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIDPositionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersIDSynergiesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{ID}/synergies', params] as const
}

export function getUsersIDSynergiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['synergies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIDSynergiesQueryKey>
  >({
    queryKey: getUsersIDSynergiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .synergies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIDSynergies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIDSynergiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['synergies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIDSynergiesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).synergies.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersIDSynergies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['synergies']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersIDSynergiesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey() {
  return ['users', '/users/~'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['~']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.users)['~']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users['~'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['~']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client.users)['~']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['~']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPatchUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['~']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebhooksQueryKey() {
  return ['webhooks', '/webhooks'] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
    const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.webhooks>[0]) {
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
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWebhooksID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
