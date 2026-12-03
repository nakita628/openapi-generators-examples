import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getActionsKey() {
  return ['actions'] as const
}

export function getApplicationsKey() {
  return ['applications'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getBoardsKey() {
  return ['boards'] as const
}

export function getCardsKey() {
  return ['cards'] as const
}

export function getChecklistsKey() {
  return ['checklists'] as const
}

export function getCustomFieldsKey() {
  return ['customFields'] as const
}

export function getEmojiKey() {
  return ['emoji'] as const
}

export function getEnterprisesKey() {
  return ['enterprises'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getMembersKey() {
  return ['members'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getActionsIdQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}', params, keyArgs] as const
}

export function getActionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdQueryKey>
  >({
    queryKey: getActionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutActionsIdMutationKey() {
  return ['actions', '/actions/{id}', 'PUT'] as const
}

export function getPutActionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actions>['put']>[0]
      options: Parameters<ReturnType<typeof client.actions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutActionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.actions>['put']>[0]
          options: Parameters<ReturnType<typeof client.actions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutActionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteActionsIdMutationKey() {
  return ['actions', '/actions/{id}', 'DELETE'] as const
}

export function getDeleteActionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteActionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteActionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionsIdFieldQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
) {
  return ['actions', '/actions/{id}/{field}', params, params2] as const
}

export function getActionsIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdFieldQueryKey>
  >({
    queryKey: getActionsIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  params2: () => Parameters<ReturnType<typeof client.actions>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.actions>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionsIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getActionsIdBoardQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/board', params, keyArgs] as const
}

export function getActionsIdBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdBoardQueryKey>
  >({
    queryKey: getActionsIdBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .board.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['board']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIdBoardQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getActionsIdCardQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/card', params, keyArgs] as const
}

export function getActionsIdCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['card']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdCardQueryKey>
  >({
    queryKey: getActionsIdCardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .card.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['card']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIdCardQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getActionsIdListQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/list', params, keyArgs] as const
}

export function getActionsIdListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdListQueryKey>
  >({
    queryKey: getActionsIdListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['list']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIdListQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getActionsIdMemberQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/member', params, keyArgs] as const
}

export function getActionsIdMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdMemberQueryKey>
  >({
    queryKey: getActionsIdMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .member.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['member']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIdMemberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getActionsIdMemberCreatorQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/memberCreator', params, keyArgs] as const
}

export function getActionsIdMemberCreatorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdMemberCreatorQueryKey>
  >({
    queryKey: getActionsIdMemberCreatorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .memberCreator.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdMemberCreator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['memberCreator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdMemberCreatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['memberCreator']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionsIdMemberCreatorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getActionsIdOrganizationQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{id}/organization', params, keyArgs] as const
}

export function getActionsIdOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdOrganizationQueryKey>
  >({
    queryKey: getActionsIdOrganizationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['organization']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionsIdOrganizationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutActionsIdTextMutationKey() {
  return ['actions', '/actions/{id}/text', 'PUT'] as const
}

export function getPutActionsIdTextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
      options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActionsIdTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).text.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutActionsIdText<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['text']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.actions>['text']['put']>[0]
          options: Parameters<ReturnType<typeof client.actions>['text']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutActionsIdTextMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionsIdActionReactionsQueryKey(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['reactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/reactions', params, keyArgs] as const
}

export function getActionsIdActionReactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['reactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionReactionsQueryKey>
  >({
    queryKey: getActionsIdActionReactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .reactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdActionReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['reactions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionsIdActionReactionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostActionsIdActionReactionsMutationKey() {
  return ['actions', '/actions/{idAction}/reactions', 'POST'] as const
}

export function getPostActionsIdActionReactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionsIdActionReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionsIdActionReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['reactions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.actions>['reactions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionsIdActionReactionsMutationOptions<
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

export function getActionsIdActionReactionsIdQueryKey(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions/{idAction}/reactions/{id}', params, params2, keyArgs] as const
}

export function getActionsIdActionReactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionReactionsIdQueryKey>
  >({
    queryKey: getActionsIdActionReactionsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .reactions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdActionReactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  params2: () => Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionReactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionsIdActionReactionsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteActionsIdActionReactionsIdMutationKey() {
  return ['actions', '/actions/{idAction}/reactions/{id}', 'DELETE'] as const
}

export function getDeleteActionsIdActionReactionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actions>[0],
  params2: Parameters<ReturnType<typeof client.actions>['reactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActionsIdActionReactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).reactions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteActionsIdActionReactionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  params2: () => Parameters<ReturnType<typeof client.actions>['reactions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.actions>['reactions']>['delete']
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
    const mutationDefaults = getDeleteActionsIdActionReactionsIdMutationOptions<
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

export function getActionsIdActionReactionsSummaryQueryKey(
  params: Parameters<typeof client.actions>[0],
) {
  return ['actions', '/actions/{idAction}/reactionsSummary', params] as const
}

export function getActionsIdActionReactionsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['reactionsSummary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdActionReactionsSummaryQueryKey>
  >({
    queryKey: getActionsIdActionReactionsSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .reactionsSummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionsIdActionReactionsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actions>['reactionsSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIdActionReactionsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['reactionsSummary']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionsIdActionReactionsSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApplicationsKeyComplianceQueryKey(
  params: Parameters<typeof client.applications>[0],
) {
  return ['applications', '/applications/{key}/compliance', params] as const
}

export function getApplicationsKeyComplianceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['compliance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsKeyComplianceQueryKey>
  >({
    queryKey: getApplicationsKeyComplianceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        .compliance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApplicationsKeyCompliance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.applications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['compliance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsKeyComplianceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['compliance']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApplicationsKeyComplianceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBatchQueryKey(options: Parameters<typeof client.batch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batch', '/batch', keyArgs] as const
}

export function getBatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(options: Parameters<typeof client.batch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchQueryKey>
  >({
    queryKey: getBatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.batch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBatch<
  TData = Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.batch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.batch.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBatchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBoardsIdMembershipsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/memberships', params, keyArgs] as const
}

export function getBoardsIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdMembershipsQueryKey>
  >({
    queryKey: getBoardsIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['memberships']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsIdQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}', params, keyArgs] as const
}

export function getBoardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdQueryKey>
  >({
    queryKey: getBoardsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoardsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutBoardsIdMutationKey() {
  return ['boards', '/boards/{id}', 'PUT'] as const
}

export function getPutBoardsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['put']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBoardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteBoardsIdMutationKey() {
  return ['boards', '/boards/{id}', 'DELETE'] as const
}

export function getDeleteBoardsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBoardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBoardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBoardsIdFieldQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
) {
  return ['boards', '/boards/{id}/{field}', params, params2] as const
}

export function getBoardsIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdFieldQueryKey>
  >({
    queryKey: getBoardsIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsBoardIdActionsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{boardId}/actions', params, keyArgs] as const
}

export function getBoardsBoardIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsBoardIdActionsQueryKey>
  >({
    queryKey: getBoardsBoardIdActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsBoardIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['actions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsBoardIdActionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsBoardIdBoardStarsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{boardId}/boardStars', params, keyArgs] as const
}

export function getBoardsBoardIdBoardStarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsBoardIdBoardStarsQueryKey>
  >({
    queryKey: getBoardsBoardIdBoardStarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .boardStars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsBoardIdBoardStars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['boardStars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdBoardStarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['boardStars']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsBoardIdBoardStarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsIdChecklistsQueryKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/checklists', params] as const
}

export function getBoardsIdChecklistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdChecklistsQueryKey>
  >({
    queryKey: getBoardsIdChecklistsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .checklists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdChecklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['checklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdChecklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['checklists']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdChecklistsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsIdCardsQueryKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/cards', params] as const
}

export function getBoardsIdCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdCardsQueryKey>
  >({
    queryKey: getBoardsIdCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['cards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoardsIdCardsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getBoardsIdCardsFilterQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
) {
  return ['boards', '/boards/{id}/cards/{filter}', params, params2] as const
}

export function getBoardsIdCardsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdCardsFilterQueryKey>
  >({
    queryKey: getBoardsIdCardsFilterQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .cards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdCardsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['cards']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdCardsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['cards']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdCardsFilterQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsIdCustomFieldsQueryKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/customFields', params] as const
}

export function getBoardsIdCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['customFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdCustomFieldsQueryKey>
  >({
    queryKey: getBoardsIdCustomFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .customFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['customFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['customFields']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdCustomFieldsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsIdLabelsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/labels', params, keyArgs] as const
}

export function getBoardsIdLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdLabelsQueryKey>
  >({
    queryKey: getBoardsIdLabelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['labels']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoardsIdLabelsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostBoardsIdLabelsMutationKey() {
  return ['boards', '/boards/{id}/labels', 'POST'] as const
}

export function getPostBoardsIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['labels']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdLabelsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBoardsIdListsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/lists', params, keyArgs] as const
}

export function getBoardsIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdListsQueryKey>
  >({
    queryKey: getBoardsIdListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['lists']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoardsIdListsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostBoardsIdListsMutationKey() {
  return ['boards', '/boards/{id}/lists', 'POST'] as const
}

export function getPostBoardsIdListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['lists']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdListsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBoardsIdListsFilterQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
) {
  return ['boards', '/boards/{id}/lists/{filter}', params, params2] as const
}

export function getBoardsIdListsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdListsFilterQueryKey>
  >({
    queryKey: getBoardsIdListsFilterQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .lists(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdListsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['lists']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdListsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['lists']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdListsFilterQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getBoardsIdMembersQueryKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/members', params] as const
}

export function getBoardsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdMembersQueryKey>
  >({
    queryKey: getBoardsIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoardsIdMembersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutBoardsIdMembersMutationKey() {
  return ['boards', '/boards/{id}/members', 'PUT'] as const
}

export function getPutBoardsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).members.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['members']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['members']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['members']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBoardsIdMembersMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutBoardsIdMembersIdMemberMutationKey() {
  return ['boards', '/boards/{id}/members/{idMember}', 'PUT'] as const
}

export function getPutBoardsIdMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMembersIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBoardsIdMembersIdMemberMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteBoardsIdMembersIdMemberMutationKey() {
  return ['boards', '/boards/{id}/members/{idMember}', 'DELETE'] as const
}

export function getDeleteBoardsIdMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsIdMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBoardsIdMembersIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.boards>['members']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBoardsIdMembersIdMemberMutationOptions<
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

export function getPutBoardsIdMembershipsIdMembershipMutationKey() {
  return ['boards', '/boards/{id}/memberships/{idMembership}', 'PUT'] as const
}

export function getPutBoardsIdMembershipsIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMembershipsIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).memberships(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMembershipsIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['memberships']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.boards>['memberships']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBoardsIdMembershipsIdMembershipMutationOptions<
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

export function getPutBoardsIdMyPrefsEmailPositionMutationKey() {
  return ['boards', '/boards/{id}/myPrefs/emailPosition', 'PUT'] as const
}

export function getPutBoardsIdMyPrefsEmailPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMyPrefsEmailPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.emailPosition.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMyPrefsEmailPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']>[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['emailPosition']['put']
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
    const mutationDefaults = getPutBoardsIdMyPrefsEmailPositionMutationOptions<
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

export function getPutBoardsIdMyPrefsIdEmailListMutationKey() {
  return ['boards', '/boards/{id}/myPrefs/idEmailList', 'PUT'] as const
}

export function getPutBoardsIdMyPrefsIdEmailListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMyPrefsIdEmailListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.idEmailList.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMyPrefsIdEmailList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['myPrefs']['idEmailList']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBoardsIdMyPrefsIdEmailListMutationOptions<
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

export function getPutBoardsIdMyPrefsShowSidebarMutationKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebar', 'PUT'] as const
}

export function getPutBoardsIdMyPrefsShowSidebarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
      options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMyPrefsShowSidebarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).myPrefs.showSidebar.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMyPrefsShowSidebar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[0]
          options: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebar']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBoardsIdMyPrefsShowSidebarMutationOptions<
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

export function getPutBoardsIdMyPrefsShowSidebarActivityMutationKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebarActivity', 'PUT'] as const
}

export function getPutBoardsIdMyPrefsShowSidebarActivityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMyPrefsShowSidebarActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.showSidebarActivity.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMyPrefsShowSidebarActivity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarActivity']['put']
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
    const mutationDefaults = getPutBoardsIdMyPrefsShowSidebarActivityMutationOptions<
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

export function getPutBoardsIdMyPrefsShowSidebarBoardActionsMutationKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebarBoardActions', 'PUT'] as const
}

export function getPutBoardsIdMyPrefsShowSidebarBoardActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMyPrefsShowSidebarBoardActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.showSidebarBoardActions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMyPrefsShowSidebarBoardActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarBoardActions']['put']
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
    const mutationDefaults = getPutBoardsIdMyPrefsShowSidebarBoardActionsMutationOptions<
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

export function getPutBoardsIdMyPrefsShowSidebarMembersMutationKey() {
  return ['boards', '/boards/{id}/myPrefs/showSidebarMembers', 'PUT'] as const
}

export function getPutBoardsIdMyPrefsShowSidebarMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBoardsIdMyPrefsShowSidebarMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .myPrefs.showSidebarMembers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBoardsIdMyPrefsShowSidebarMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.boards>['myPrefs']['showSidebarMembers']['put']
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
    const mutationDefaults = getPutBoardsIdMyPrefsShowSidebarMembersMutationOptions<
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

export function getPostBoardsIndexMutationKey() {
  return ['boards', '/boards/', 'POST'] as const
}

export function getPostBoardsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.boards.post>[0]
      options: Parameters<typeof client.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.boards.post>[0]
          options: Parameters<typeof client.boards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBoardsIdCalendarKeyGenerateMutationKey() {
  return ['boards', '/boards/{id}/calendarKey/generate', 'POST'] as const
}

export function getPostBoardsIdCalendarKeyGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdCalendarKeyGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).calendarKey.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdCalendarKeyGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['calendarKey']['generate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.boards>['calendarKey']['generate']['post']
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
    const mutationDefaults = getPostBoardsIdCalendarKeyGenerateMutationOptions<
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

export function getPostBoardsIdEmailKeyGenerateMutationKey() {
  return ['boards', '/boards/{id}/emailKey/generate', 'POST'] as const
}

export function getPostBoardsIdEmailKeyGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdEmailKeyGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).emailKey.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdEmailKeyGenerate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['emailKey']['generate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['emailKey']['generate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdEmailKeyGenerateMutationOptions<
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

export function getPostBoardsIdIdTagsMutationKey() {
  return ['boards', '/boards/{id}/idTags', 'POST'] as const
}

export function getPostBoardsIdIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[0]
      options: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).idTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['idTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[0]
          options: Parameters<ReturnType<typeof client.boards>['idTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdIdTagsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBoardsIdMarkAsViewedMutationKey() {
  return ['boards', '/boards/{id}/markAsViewed', 'POST'] as const
}

export function getPostBoardsIdMarkAsViewedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdMarkAsViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).markAsViewed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdMarkAsViewed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['markAsViewed']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['markAsViewed']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdMarkAsViewedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBoardsIdBoardPluginsQueryKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/boardPlugins', params] as const
}

export function getBoardsIdBoardPluginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdBoardPluginsQueryKey>
  >({
    queryKey: getBoardsIdBoardPluginsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .boardPlugins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdBoardPlugins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdBoardPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdBoardPluginsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostBoardsIdBoardPluginsMutationKey() {
  return ['boards', '/boards/{id}/boardPlugins', 'POST'] as const
}

export function getPostBoardsIdBoardPluginsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdBoardPluginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).boardPlugins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdBoardPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['boardPlugins']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['boardPlugins']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdBoardPluginsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteBoardsIdBoardPluginsIdPluginMutationKey() {
  return ['boards', '/boards/{id}/boardPlugins/{idPlugin}', 'DELETE'] as const
}

export function getDeleteBoardsIdBoardPluginsIdPluginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['boardPlugins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsIdBoardPluginsIdPluginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .boards(params)
        .boardPlugins(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBoardsIdBoardPluginsIdPlugin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['boardPlugins']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.boards>['boardPlugins']>['delete']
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
    const mutationDefaults = getDeleteBoardsIdBoardPluginsIdPluginMutationOptions<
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

export function getBoardsIdPluginsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['plugins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{id}/plugins', params, keyArgs] as const
}

export function getBoardsIdPluginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['plugins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdPluginsQueryKey>
  >({
    queryKey: getBoardsIdPluginsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .plugins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdPlugins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['plugins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['plugins']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoardsIdPluginsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostBoardsIdExportsMutationKey() {
  return ['boards', '/boards/{id}/exports', 'POST'] as const
}

export function getPostBoardsIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBoardsIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['exports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBoardsIdExportsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBoardsIdExportsIdExportQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
) {
  return ['boards', '/boards/{id}/exports/{idExport}', params, params2] as const
}

export function getBoardsIdExportsIdExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdExportsIdExportQueryKey>
  >({
    queryKey: getBoardsIdExportsIdExportQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .exports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdExportsIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdExportsIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdExportsIdExportQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteBoardsIdExportsIdExportMutationKey() {
  return ['boards', '/boards/{id}/exports/{idExport}', 'DELETE'] as const
}

export function getDeleteBoardsIdExportsIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsIdExportsIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).exports(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBoardsIdExportsIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.boards>['exports']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBoardsIdExportsIdExportMutationOptions<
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

export function getBoardsIdExportsIdExportDownloadQueryKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
) {
  return ['boards', '/boards/{id}/exports/{idExport}/download', params, params2] as const
}

export function getBoardsIdExportsIdExportDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdExportsIdExportDownloadQueryKey>
  >({
    queryKey: getBoardsIdExportsIdExportDownloadQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .exports(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdExportsIdExportDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  params2: () => Parameters<ReturnType<typeof client.boards>['exports']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdExportsIdExportDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.boards>['exports']>['download']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdExportsIdExportDownloadQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getBoardsIdExportsMostRecentQueryKey(params: Parameters<typeof client.boards>[0]) {
  return ['boards', '/boards/{id}/exports/mostRecent', params] as const
}

export function getBoardsIdExportsMostRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsIdExportsMostRecentQueryKey>
  >({
    queryKey: getBoardsIdExportsMostRecentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .exports.mostRecent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBoardsIdExportsMostRecent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.boards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsIdExportsMostRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['exports']['mostRecent']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBoardsIdExportsMostRecentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCardsMutationKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function getPostCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cards.post>[0]
      options: Parameters<typeof client.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.cards.post>[0]
          options: Parameters<typeof client.cards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}', params, keyArgs] as const
}

export function getCardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdQueryKey>
  >({
    queryKey: getCardsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutCardsIdMutationKey() {
  return ['cards', '/cards/{id}', 'PUT'] as const
}

export function getPutCardsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['put']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCardsIdMutationKey() {
  return ['cards', '/cards/{id}', 'DELETE'] as const
}

export function getDeleteCardsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdFieldQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
) {
  return ['cards', '/cards/{id}/{field}', params, params2] as const
}

export function getCardsIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdFieldQueryKey>
  >({
    queryKey: getCardsIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getCardsIdActionsQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/actions', params, keyArgs] as const
}

export function getCardsIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdActionsQueryKey>
  >({
    queryKey: getCardsIdActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['actions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdActionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getCardsIdAttachmentsQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/attachments', params, keyArgs] as const
}

export function getCardsIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdAttachmentsQueryKey>
  >({
    queryKey: getCardsIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['attachments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCardsIdAttachmentsMutationKey() {
  return ['cards', '/cards/{id}/attachments', 'POST'] as const
}

export function getPostCardsIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['attachments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdAttachmentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdAttachmentsIdAttachmentQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/attachments/{idAttachment}', params, params2, keyArgs] as const
}

export function getCardsIdAttachmentsIdAttachmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdAttachmentsIdAttachmentQueryKey>
  >({
    queryKey: getCardsIdAttachmentsIdAttachmentQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdAttachmentsIdAttachment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdAttachmentsIdAttachmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdAttachmentsIdAttachmentQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteCardsIdAttachmentsIdAttachmentMutationKey() {
  return ['cards', '/cards/{id}/attachments/{idAttachment}', 'DELETE'] as const
}

export function getDeleteCardsIdAttachmentsIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdAttachmentsIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).attachments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdAttachmentsIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['attachments']>['delete']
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
    const mutationDefaults = getDeleteCardsIdAttachmentsIdAttachmentMutationOptions<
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

export function getCardsIdBoardQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/board', params, keyArgs] as const
}

export function getCardsIdBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdBoardQueryKey>
  >({
    queryKey: getCardsIdBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .board.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['board']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdBoardQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getCardsIdCheckItemStatesQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/checkItemStates', params, keyArgs] as const
}

export function getCardsIdCheckItemStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCheckItemStatesQueryKey>
  >({
    queryKey: getCardsIdCheckItemStatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .checkItemStates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdCheckItemStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checkItemStates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCheckItemStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['checkItemStates']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdCheckItemStatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCardsIdChecklistsQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/checklists', params, keyArgs] as const
}

export function getCardsIdChecklistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdChecklistsQueryKey>
  >({
    queryKey: getCardsIdChecklistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .checklists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdChecklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdChecklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['checklists']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdChecklistsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostCardsIdChecklistsMutationKey() {
  return ['cards', '/cards/{id}/checklists', 'POST'] as const
}

export function getPostCardsIdChecklistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdChecklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).checklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdChecklists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['checklists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['checklists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdChecklistsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdCheckItemIdCheckItemQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/checkItem/{idCheckItem}', params, params2, keyArgs] as const
}

export function getCardsIdCheckItemIdCheckItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCheckItemIdCheckItemQueryKey>
  >({
    queryKey: getCardsIdCheckItemIdCheckItemQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .checkItem(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdCheckItemIdCheckItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCheckItemIdCheckItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdCheckItemIdCheckItemQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutCardsIdCheckItemIdCheckItemMutationKey() {
  return ['cards', '/cards/{id}/checkItem/{idCheckItem}', 'PUT'] as const
}

export function getPutCardsIdCheckItemIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCheckItemIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).checkItem(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsIdCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCardsIdCheckItemIdCheckItemMutationOptions<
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

export function getDeleteCardsIdCheckItemIdCheckItemMutationKey() {
  return ['cards', '/cards/{id}/checkItem/{idCheckItem}', 'DELETE'] as const
}

export function getDeleteCardsIdCheckItemIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdCheckItemIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).checkItem(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['checkItem']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['checkItem']>['delete']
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
    const mutationDefaults = getDeleteCardsIdCheckItemIdCheckItemMutationOptions<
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

export function getCardsIdListQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/list', params, keyArgs] as const
}

export function getCardsIdListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdListQueryKey>
  >({
    queryKey: getCardsIdListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['list']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdListQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getCardsIdMembersQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/members', params, keyArgs] as const
}

export function getCardsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdMembersQueryKey>
  >({
    queryKey: getCardsIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdMembersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getCardsIdMembersVotedQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/membersVoted', params, keyArgs] as const
}

export function getCardsIdMembersVotedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdMembersVotedQueryKey>
  >({
    queryKey: getCardsIdMembersVotedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .membersVoted.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdMembersVoted<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdMembersVotedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['membersVoted']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdMembersVotedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCardsIdMembersVotedMutationKey() {
  return ['cards', '/cards/{id}/membersVoted', 'POST'] as const
}

export function getPostCardsIdMembersVotedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdMembersVotedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).membersVoted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdMembersVoted<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['membersVoted']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['membersVoted']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdMembersVotedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdPluginDataQueryKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{id}/pluginData', params] as const
}

export function getCardsIdPluginDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['pluginData']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdPluginDataQueryKey>
  >({
    queryKey: getCardsIdPluginDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .pluginData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdPluginData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['pluginData']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdPluginDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['pluginData']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdPluginDataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getCardsIdStickersQueryKey(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/stickers', params, keyArgs] as const
}

export function getCardsIdStickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdStickersQueryKey>
  >({
    queryKey: getCardsIdStickersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .stickers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdStickers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdStickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['stickers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsIdStickersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostCardsIdStickersMutationKey() {
  return ['cards', '/cards/{id}/stickers', 'POST'] as const
}

export function getPostCardsIdStickersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdStickersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).stickers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['stickers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['stickers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdStickersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdStickersIdStickerQueryKey(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards/{id}/stickers/{idSticker}', params, params2, keyArgs] as const
}

export function getCardsIdStickersIdStickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdStickersIdStickerQueryKey>
  >({
    queryKey: getCardsIdStickersIdStickerQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .stickers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdStickersIdSticker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdStickersIdStickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdStickersIdStickerQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPutCardsIdStickersIdStickerMutationKey() {
  return ['cards', '/cards/{id}/stickers/{idSticker}', 'PUT'] as const
}

export function getPutCardsIdStickersIdStickerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdStickersIdStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).stickers(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsIdStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCardsIdStickersIdStickerMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCardsIdStickersIdStickerMutationKey() {
  return ['cards', '/cards/{id}/stickers/{idSticker}', 'DELETE'] as const
}

export function getDeleteCardsIdStickersIdStickerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['stickers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdStickersIdStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).stickers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdStickersIdSticker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['stickers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.cards>['stickers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCardsIdStickersIdStickerMutationOptions<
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

export function getPutCardsIdActionsIdActionCommentsMutationKey() {
  return ['cards', '/cards/{id}/actions/{idAction}/comments', 'PUT'] as const
}

export function getPutCardsIdActionsIdActionCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdActionsIdActionCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .actions(params2)
        .comments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsIdActionsIdActionComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['actions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['put']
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
    const mutationDefaults = getPutCardsIdActionsIdActionCommentsMutationOptions<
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

export function getDeleteCardsIdActionsIdActionCommentsMutationKey() {
  return ['cards', '/cards/{id}/actions/{idAction}/comments', 'DELETE'] as const
}

export function getDeleteCardsIdActionsIdActionCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdActionsIdActionCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .actions(params2)
        .comments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdActionsIdActionComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['actions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['actions']>['comments']['delete']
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
    const mutationDefaults = getDeleteCardsIdActionsIdActionCommentsMutationOptions<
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

export function getPutCardsIdCardCustomFieldIdCustomFieldItemMutationKey() {
  return ['cards', '/cards/{idCard}/customField/{idCustomField}/item', 'PUT'] as const
}

export function getPutCardsIdCardCustomFieldIdCustomFieldItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['customField']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardCustomFieldIdCustomFieldItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .customField(params2)
        .item.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsIdCardCustomFieldIdCustomFieldItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['customField']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['customField']>['item']['put']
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
    const mutationDefaults = getPutCardsIdCardCustomFieldIdCustomFieldItemMutationOptions<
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

export function getPutCardsIdCardCustomFieldsMutationKey() {
  return ['cards', '/cards/{idCard}/customFields', 'PUT'] as const
}

export function getPutCardsIdCardCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsIdCardCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCardsIdCardCustomFieldsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCardsIdCustomFieldItemsQueryKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{id}/customFieldItems', params] as const
}

export function getCardsIdCustomFieldItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['customFieldItems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsIdCustomFieldItemsQueryKey>
  >({
    queryKey: getCardsIdCustomFieldItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .customFieldItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCardsIdCustomFieldItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['customFieldItems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsIdCustomFieldItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['customFieldItems']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCardsIdCustomFieldItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCardsIdActionsCommentsMutationKey() {
  return ['cards', '/cards/{id}/actions/comments', 'POST'] as const
}

export function getPostCardsIdActionsCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdActionsCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).actions.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdActionsComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['actions']['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['actions']['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdActionsCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCardsIdIdLabelsMutationKey() {
  return ['cards', '/cards/{id}/idLabels', 'POST'] as const
}

export function getPostCardsIdIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idLabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idLabels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['idLabels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdIdLabelsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCardsIdIdMembersMutationKey() {
  return ['cards', '/cards/{id}/idMembers', 'POST'] as const
}

export function getPostCardsIdIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['idMembers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['idMembers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCardsIdLabelsMutationKey() {
  return ['cards', '/cards/{id}/labels', 'POST'] as const
}

export function getPostCardsIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
      options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cards>['labels']['post']>[0]
          options: Parameters<ReturnType<typeof client.cards>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCardsIdLabelsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCardsIdMarkAssociatedNotificationsReadMutationKey() {
  return ['cards', '/cards/{id}/markAssociatedNotificationsRead', 'POST'] as const
}

export function getPostCardsIdMarkAssociatedNotificationsReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsIdMarkAssociatedNotificationsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .markAssociatedNotificationsRead.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCardsIdMarkAssociatedNotificationsRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.cards>['markAssociatedNotificationsRead']['post']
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
    const mutationDefaults = getPostCardsIdMarkAssociatedNotificationsReadMutationOptions<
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

export function getDeleteCardsIdIdLabelsIdLabelMutationKey() {
  return ['cards', '/cards/{id}/idLabels/{idLabel}', 'DELETE'] as const
}

export function getDeleteCardsIdIdLabelsIdLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idLabels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdIdLabelsIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idLabels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdIdLabelsIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['idLabels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idLabels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCardsIdIdLabelsIdLabelMutationOptions<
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

export function getDeleteCardsIdIdMembersIdMemberMutationKey() {
  return ['cards', '/cards/{id}/idMembers/{idMember}', 'DELETE'] as const
}

export function getDeleteCardsIdIdMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['idMembers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdIdMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).idMembers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['idMembers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['idMembers']>['delete']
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
    const mutationDefaults = getDeleteCardsIdIdMembersIdMemberMutationOptions<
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

export function getDeleteCardsIdMembersVotedIdMemberMutationKey() {
  return ['cards', '/cards/{id}/membersVoted/{idMember}', 'DELETE'] as const
}

export function getDeleteCardsIdMembersVotedIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['membersVoted']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdMembersVotedIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).membersVoted(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdMembersVotedIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['membersVoted']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['membersVoted']>['delete']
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
    const mutationDefaults = getDeleteCardsIdMembersVotedIdMemberMutationOptions<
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

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationKey() {
  return [
    'cards',
    '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
    'PUT',
  ] as const
}

export function getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .cards(params)
        .checklist(params2)
        .checkItem(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['checklist']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.cards>['checklist']>['checkItem']>['put']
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
      getPutCardsIdCardChecklistIdChecklistCheckItemIdCheckItemMutationOptions<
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

export function getDeleteCardsIdChecklistsIdChecklistMutationKey() {
  return ['cards', '/cards/{id}/checklists/{idChecklist}', 'DELETE'] as const
}

export function getDeleteCardsIdChecklistsIdChecklistMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  params2: Parameters<ReturnType<typeof client.cards>['checklists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCardsIdChecklistsIdChecklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).checklists(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCardsIdChecklistsIdChecklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cards>[0],
  params2: () => Parameters<ReturnType<typeof client.cards>['checklists']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.cards>['checklists']>['delete']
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
    const mutationDefaults = getDeleteCardsIdChecklistsIdChecklistMutationOptions<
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

export function getPostChecklistsMutationKey() {
  return ['checklists', '/checklists', 'POST'] as const
}

export function getPostChecklistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.checklists.post>[0]
      options: Parameters<typeof client.checklists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostChecklists<
  TError = Exclude<Awaited<ReturnType<typeof client.checklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.checklists.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.checklists.post>[0]
          options: Parameters<typeof client.checklists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChecklistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChecklistsIdQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{id}', params, keyArgs] as const
}

export function getChecklistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdQueryKey>
  >({
    queryKey: getChecklistsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChecklistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checklists>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecklistsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutChecklistsIdMutationKey() {
  return ['checklists', '/checklists/{id}', 'PUT'] as const
}

export function getPutChecklistsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.checklists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.checklists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecklistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutChecklistsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.checklists>['put']>[0]
          options?: Parameters<ReturnType<typeof client.checklists>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChecklistsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteChecklistsIdMutationKey() {
  return ['checklists', '/checklists/{id}', 'DELETE'] as const
}

export function getDeleteChecklistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecklistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChecklistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.checklists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.checklists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChecklistsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChecklistsIdFieldQueryKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
) {
  return ['checklists', '/checklists/{id}/{field}', params, params2] as const
}

export function getChecklistsIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdFieldQueryKey>
  >({
    queryKey: getChecklistsIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChecklistsIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checklists>[0],
  params2: () => Parameters<ReturnType<typeof client.checklists>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChecklistsIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPutChecklistsIdFieldMutationKey() {
  return ['checklists', '/checklists/{id}/{field}', 'PUT'] as const
}

export function getPutChecklistsIdFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecklistsIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutChecklistsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checklists>[0],
  params2: () => Parameters<ReturnType<typeof client.checklists>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.checklists>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChecklistsIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChecklistsIdBoardQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{id}/board', params, keyArgs] as const
}

export function getChecklistsIdBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdBoardQueryKey>
  >({
    queryKey: getChecklistsIdBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .board.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChecklistsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checklists>['board']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecklistsIdBoardQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getChecklistsIdCardsQueryKey(params: Parameters<typeof client.checklists>[0]) {
  return ['checklists', '/checklists/{id}/cards', params] as const
}

export function getChecklistsIdCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdCardsQueryKey>
  >({
    queryKey: getChecklistsIdCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChecklistsIdCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checklists>['cards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChecklistsIdCardsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getChecklistsIdCheckItemsQueryKey(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checklists', '/checklists/{id}/checkItems', params, keyArgs] as const
}

export function getChecklistsIdCheckItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  options?: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdCheckItemsQueryKey>
  >({
    queryKey: getChecklistsIdCheckItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .checkItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChecklistsIdCheckItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdCheckItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checklists>['checkItems']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChecklistsIdCheckItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostChecklistsIdCheckItemsMutationKey() {
  return ['checklists', '/checklists/{id}/checkItems', 'POST'] as const
}

export function getPostChecklistsIdCheckItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checklists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
      options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecklistsIdCheckItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checklists(params).checkItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostChecklistsIdCheckItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checklists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checklists>['checkItems']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[0]
          options: Parameters<ReturnType<typeof client.checklists>['checkItems']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChecklistsIdCheckItemsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChecklistsIdCheckItemsIdCheckItemQueryKey(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'checklists',
    '/checklists/{id}/checkItems/{idCheckItem}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getChecklistsIdCheckItemsIdCheckItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecklistsIdCheckItemsIdCheckItemQueryKey>
  >({
    queryKey: getChecklistsIdCheckItemsIdCheckItemQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checklists(params)
        .checkItems(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChecklistsIdCheckItemsIdCheckItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checklists>[0],
  params2: () => Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecklistsIdCheckItemsIdCheckItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChecklistsIdCheckItemsIdCheckItemQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteChecklistsIdCheckItemsIdCheckItemMutationKey() {
  return ['checklists', '/checklists/{id}/checkItems/{idCheckItem}', 'DELETE'] as const
}

export function getDeleteChecklistsIdCheckItemsIdCheckItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checklists>[0],
  params2: Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecklistsIdCheckItemsIdCheckItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .checklists(params)
        .checkItems(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteChecklistsIdCheckItemsIdCheckItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.checklists>[0],
  params2: () => Parameters<ReturnType<typeof client.checklists>['checkItems']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.checklists>['checkItems']>['delete']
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
    const mutationDefaults = getDeleteChecklistsIdCheckItemsIdCheckItemMutationOptions<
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

export function getPostCustomFieldsMutationKey() {
  return ['customFields', '/customFields', 'POST'] as const
}

export function getPostCustomFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.customFields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.customFields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.customFields.post>[0]
      options?: Parameters<typeof client.customFields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customFields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.customFields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.customFields.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.customFields.post>[0]
          options?: Parameters<typeof client.customFields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCustomFieldsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCustomFieldsIdQueryKey(params: Parameters<typeof client.customFields>[0]) {
  return ['customFields', '/customFields/{id}', params] as const
}

export function getCustomFieldsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: Parameters<ReturnType<typeof client.customFields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomFieldsIdQueryKey>
  >({
    queryKey: getCustomFieldsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customFields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomFieldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customFields>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customFields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customFields>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomFieldsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutCustomFieldsIdMutationKey() {
  return ['customFields', '/customFields/{id}', 'PUT'] as const
}

export function getPutCustomFieldsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customFields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customFields>['put']>[0]
      options?: Parameters<ReturnType<typeof client.customFields>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomFieldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customFields(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCustomFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customFields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customFields>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.customFields>['put']>[0]
          options?: Parameters<ReturnType<typeof client.customFields>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCustomFieldsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCustomFieldsIdMutationKey() {
  return ['customFields', '/customFields/{id}', 'DELETE'] as const
}

export function getDeleteCustomFieldsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customFields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customFields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.customFields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomFieldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customFields(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCustomFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customFields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customFields>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customFields>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.customFields>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCustomFieldsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCustomFieldsIdOptionsQueryKey(
  params: Parameters<typeof client.customFields>[0],
) {
  return ['customFields', '/customFields/{id}/options', params] as const
}

export function getCustomFieldsIdOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  options?: Parameters<ReturnType<typeof client.customFields>['options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomFieldsIdOptionsQueryKey>
  >({
    queryKey: getCustomFieldsIdOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customFields(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomFieldsIdOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customFields>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsIdOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customFields>['options']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomFieldsIdOptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostCustomFieldsIdOptionsMutationKey() {
  return ['customFields', '/customFields/{id}/options', 'POST'] as const
}

export function getPostCustomFieldsIdOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.customFields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsIdOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customFields(params).options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCustomFieldsIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customFields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customFields>['options']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[0]
          options?: Parameters<ReturnType<typeof client.customFields>['options']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCustomFieldsIdOptionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCustomFieldsIdOptionsIdCustomFieldOptionQueryKey(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
) {
  return [
    'customFields',
    '/customFields/{id}/options/{idCustomFieldOption}',
    params,
    params2,
  ] as const
}

export function getCustomFieldsIdOptionsIdCustomFieldOptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomFieldsIdOptionsIdCustomFieldOptionQueryKey>
  >({
    queryKey: getCustomFieldsIdOptionsIdCustomFieldOptionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customFields(params)
        .options(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomFieldsIdOptionsIdCustomFieldOption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customFields>[0],
  params2: () => Parameters<ReturnType<typeof client.customFields>['options']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsIdOptionsIdCustomFieldOptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customFields>['options']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomFieldsIdOptionsIdCustomFieldOptionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteCustomFieldsIdOptionsIdCustomFieldOptionMutationKey() {
  return ['customFields', '/customFields/{id}/options/{idCustomFieldOption}', 'DELETE'] as const
}

export function getDeleteCustomFieldsIdOptionsIdCustomFieldOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customFields>[0],
  params2: Parameters<ReturnType<typeof client.customFields>['options']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomFieldsIdOptionsIdCustomFieldOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customFields(params)
        .options(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCustomFieldsIdOptionsIdCustomFieldOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.customFields>[0],
  params2: () => Parameters<ReturnType<typeof client.customFields>['options']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customFields>['options']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customFields>['options']>['delete']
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
    const mutationDefaults = getDeleteCustomFieldsIdOptionsIdCustomFieldOptionMutationOptions<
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

export function getEmojiQueryKey(options?: Parameters<typeof client.emoji.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emoji', '/emoji', keyArgs] as const
}

export function getEmojiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(options?: Parameters<typeof client.emoji.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmojiQueryKey>
  >({
    queryKey: getEmojiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emoji.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEmoji<
  TData = Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emoji.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmojiQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEnterprisesIdQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}', params, keyArgs] as const
}

export function getEnterprisesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdQueryKey>
  >({
    queryKey: getEnterprisesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnterprisesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEnterprisesIdAuditlogQueryKey(params: Parameters<typeof client.enterprises>[0]) {
  return ['enterprises', '/enterprises/{id}/auditlog', params] as const
}

export function getEnterprisesIdAuditlogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['auditlog']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdAuditlogQueryKey>
  >({
    queryKey: getEnterprisesIdAuditlogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .auditlog.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdAuditlog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['auditlog']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdAuditlogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['auditlog']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdAuditlogQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnterprisesIdAdminsQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['admins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/admins', params, keyArgs] as const
}

export function getEnterprisesIdAdminsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['admins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdAdminsQueryKey>
  >({
    queryKey: getEnterprisesIdAdminsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .admins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['admins']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdAdminsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnterprisesIdSignupUrlQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['signupUrl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/signupUrl', params, keyArgs] as const
}

export function getEnterprisesIdSignupUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['signupUrl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdSignupUrlQueryKey>
  >({
    queryKey: getEnterprisesIdSignupUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .signupUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdSignupUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['signupUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdSignupUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['signupUrl']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdSignupUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnterprisesIdMembersQueryQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['members']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/members/query', params, keyArgs] as const
}

export function getEnterprisesIdMembersQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['members']['query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdMembersQueryQueryKey>
  >({
    queryKey: getEnterprisesIdMembersQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .members.query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdMembersQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdMembersQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['members']['query']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdMembersQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnterprisesIdMembersQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/members', params, keyArgs] as const
}

export function getEnterprisesIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdMembersQueryKey>
  >({
    queryKey: getEnterprisesIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnterprisesIdMembersIdMemberQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/members/{idMember}', params, params2, keyArgs] as const
}

export function getEnterprisesIdMembersIdMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdMembersIdMemberQueryKey>
  >({
    queryKey: getEnterprisesIdMembersIdMemberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdMembersIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdMembersIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['members']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdMembersIdMemberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEnterprisesIdTransferrableOrganizationIdOrganizationQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['organization']>[0],
) {
  return [
    'enterprises',
    '/enterprises/{id}/transferrable/organization/{idOrganization}',
    params,
    params2,
  ] as const
}

export function getEnterprisesIdTransferrableOrganizationIdOrganizationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['organization']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdTransferrableOrganizationIdOrganizationQueryKey>
  >({
    queryKey: getEnterprisesIdTransferrableOrganizationIdOrganizationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .transferrable.organization(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdTransferrableOrganizationIdOrganization<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<
    ReturnType<typeof client.enterprises>['transferrable']['organization']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.enterprises>['transferrable']['organization']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdTransferrableOrganizationIdOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['transferrable']['organization']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdTransferrableOrganizationIdOrganizationQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEnterprisesIdTransferrableBulkIdOrganizationsQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['bulk']>[0],
) {
  return [
    'enterprises',
    '/enterprises/{id}/transferrable/bulk/{idOrganizations}',
    params,
    params2,
  ] as const
}

export function getEnterprisesIdTransferrableBulkIdOrganizationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['transferrable']['bulk']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdTransferrableBulkIdOrganizationsQueryKey>
  >({
    queryKey: getEnterprisesIdTransferrableBulkIdOrganizationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .transferrable.bulk(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdTransferrableBulkIdOrganizations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['transferrable']['bulk']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdTransferrableBulkIdOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['transferrable']['bulk']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdTransferrableBulkIdOrganizationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEnterprisesIdClaimableOrganizationsQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/claimableOrganizations', params, keyArgs] as const
}

export function getEnterprisesIdClaimableOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdClaimableOrganizationsQueryKey>
  >({
    queryKey: getEnterprisesIdClaimableOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .claimableOrganizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdClaimableOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdClaimableOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['claimableOrganizations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdClaimableOrganizationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnterprisesIdPendingOrganizationsQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/pendingOrganizations', params, keyArgs] as const
}

export function getEnterprisesIdPendingOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdPendingOrganizationsQueryKey>
  >({
    queryKey: getEnterprisesIdPendingOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .pendingOrganizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdPendingOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdPendingOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['pendingOrganizations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdPendingOrganizationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostEnterprisesIdTokensMutationKey() {
  return ['enterprises', '/enterprises/{id}/tokens', 'POST'] as const
}

export function getPostEnterprisesIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterprisesIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprises(params).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEnterprisesIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[0]
          options?: Parameters<ReturnType<typeof client.enterprises>['tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnterprisesIdTokensMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnterprisesIdOrganizationsQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprises', '/enterprises/{id}/organizations', params, keyArgs] as const
}

export function getEnterprisesIdOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.enterprises>['organizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdOrganizationsQueryKey>
  >({
    queryKey: getEnterprisesIdOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .organizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprises>['organizations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdOrganizationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutEnterprisesIdOrganizationsMutationKey() {
  return ['enterprises', '/enterprises/{id}/organizations', 'PUT'] as const
}

export function getPutEnterprisesIdOrganizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[0]
      options: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnterprisesIdOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprises(params).organizations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutEnterprisesIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprises>['organizations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[0]
          options: Parameters<ReturnType<typeof client.enterprises>['organizations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEnterprisesIdOrganizationsMutationOptions<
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

export function getPutEnterprisesIdMembersIdMemberLicensedMutationKey() {
  return ['enterprises', '/enterprises/{id}/members/{idMember}/licensed', 'PUT'] as const
}

export function getPutEnterprisesIdMembersIdMemberLicensedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnterprisesIdMembersIdMemberLicensedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .enterprises(params)
        .members(params2)
        .licensed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutEnterprisesIdMembersIdMemberLicensed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['licensed']['put']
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
    const mutationDefaults = getPutEnterprisesIdMembersIdMemberLicensedMutationOptions<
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

export function getPutEnterprisesIdMembersIdMemberDeactivatedMutationKey() {
  return ['enterprises', '/enterprises/{id}/members/{idMember}/deactivated', 'PUT'] as const
}

export function getPutEnterprisesIdMembersIdMemberDeactivatedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnterprisesIdMembersIdMemberDeactivatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .enterprises(params)
        .members(params2)
        .deactivated.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutEnterprisesIdMembersIdMemberDeactivated<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['members']>['deactivated']['put']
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
    const mutationDefaults = getPutEnterprisesIdMembersIdMemberDeactivatedMutationOptions<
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

export function getPutEnterprisesIdAdminsIdMemberMutationKey() {
  return ['enterprises', '/enterprises/{id}/admins/{idMember}', 'PUT'] as const
}

export function getPutEnterprisesIdAdminsIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['admins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnterprisesIdAdminsIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprises(params).admins(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutEnterprisesIdAdminsIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['admins']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['admins']>['put']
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
    const mutationDefaults = getPutEnterprisesIdAdminsIdMemberMutationOptions<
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

export function getDeleteEnterprisesIdAdminsIdMemberMutationKey() {
  return ['enterprises', '/enterprises/{id}/admins/{idMember}', 'DELETE'] as const
}

export function getDeleteEnterprisesIdAdminsIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['admins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnterprisesIdAdminsIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprises(params).admins(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteEnterprisesIdAdminsIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['admins']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['admins']>['delete']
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
    const mutationDefaults = getDeleteEnterprisesIdAdminsIdMemberMutationOptions<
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

export function getDeleteEnterprisesIdOrganizationsIdOrgMutationKey() {
  return ['enterprises', '/enterprises/{id}/organizations/{idOrg}', 'DELETE'] as const
}

export function getDeleteEnterprisesIdOrganizationsIdOrgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnterprisesIdOrganizationsIdOrgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .enterprises(params)
        .organizations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteEnterprisesIdOrganizationsIdOrg<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['organizations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.enterprises>['organizations']>['delete']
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
    const mutationDefaults = getDeleteEnterprisesIdOrganizationsIdOrgMutationOptions<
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

export function getEnterprisesIdOrganizationsBulkIdOrganizationsQueryKey(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']['bulk']>[0],
) {
  return [
    'enterprises',
    '/enterprises/{id}/organizations/bulk/{idOrganizations}',
    params,
    params2,
  ] as const
}

export function getEnterprisesIdOrganizationsBulkIdOrganizationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.enterprises>['organizations']['bulk']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterprisesIdOrganizationsBulkIdOrganizationsQueryKey>
  >({
    queryKey: getEnterprisesIdOrganizationsBulkIdOrganizationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprises(params)
        .organizations.bulk(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnterprisesIdOrganizationsBulkIdOrganizations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enterprises>[0],
  params2: () => Parameters<ReturnType<typeof client.enterprises>['organizations']['bulk']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterprisesIdOrganizationsBulkIdOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enterprises>['organizations']['bulk']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnterprisesIdOrganizationsBulkIdOrganizationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getLabelsIdQueryKey(
  params: Parameters<typeof client.labels>[0],
  options?: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/{id}', params, keyArgs] as const
}

export function getLabelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsIdQueryKey>
  >({
    queryKey: getLabelsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.labels>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLabelsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutLabelsIdMutationKey() {
  return ['labels', '/labels/{id}', 'PUT'] as const
}

export function getPutLabelsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.labels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutLabelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.labels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.labels>['put']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLabelsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLabelsIdMutationKey() {
  return ['labels', '/labels/{id}', 'DELETE'] as const
}

export function getDeleteLabelsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLabelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.labels>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLabelsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutLabelsIdFieldMutationKey() {
  return ['labels', '/labels/{id}/{field}', 'PUT'] as const
}

export function getPutLabelsIdFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  params2: Parameters<ReturnType<typeof client.labels>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutLabelsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.labels>[0],
  params2: () => Parameters<ReturnType<typeof client.labels>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.labels>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLabelsIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostLabelsMutationKey() {
  return ['labels', '/labels', 'POST'] as const
}

export function getPostLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.labels.post>[0]
      options: Parameters<typeof client.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.labels.post>[0]
          options: Parameters<typeof client.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLabelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getListsIdQueryKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}', params, keyArgs] as const
}

export function getListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdQueryKey>
  >({
    queryKey: getListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutListsIdMutationKey() {
  return ['lists', '/lists/{id}', 'PUT'] as const
}

export function getPutListsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutListsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.lists>['put']>[0]
          options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutListsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostListsMutationKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function getPostListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lists.post>[0]
      options: Parameters<typeof client.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.lists.post>[0]
          options: Parameters<typeof client.lists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostListsIdArchiveAllCardsMutationKey() {
  return ['lists', '/lists/{id}/archiveAllCards', 'POST'] as const
}

export function getPostListsIdArchiveAllCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsIdArchiveAllCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).archiveAllCards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostListsIdArchiveAllCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['archiveAllCards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[0]
          options?: Parameters<ReturnType<typeof client.lists>['archiveAllCards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListsIdArchiveAllCardsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostListsIdMoveAllCardsMutationKey() {
  return ['lists', '/lists/{id}/moveAllCards', 'POST'] as const
}

export function getPostListsIdMoveAllCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
      options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsIdMoveAllCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).moveAllCards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostListsIdMoveAllCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['moveAllCards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[0]
          options: Parameters<ReturnType<typeof client.lists>['moveAllCards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListsIdMoveAllCardsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutListsIdClosedMutationKey() {
  return ['lists', '/lists/{id}/closed', 'PUT'] as const
}

export function getPutListsIdClosedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdClosedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).closed.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutListsIdClosed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['closed']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[0]
          options?: Parameters<ReturnType<typeof client.lists>['closed']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutListsIdClosedMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutListsIdIdBoardMutationKey() {
  return ['lists', '/lists/{id}/idBoard', 'PUT'] as const
}

export function getPutListsIdIdBoardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
      options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdIdBoardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).idBoard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutListsIdIdBoard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['idBoard']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[0]
          options: Parameters<ReturnType<typeof client.lists>['idBoard']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutListsIdIdBoardMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutListsIdFieldMutationKey() {
  return ['lists', '/lists/{id}/{field}', 'PUT'] as const
}

export function getPutListsIdFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsIdFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutListsIdField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  params2: () => Parameters<ReturnType<typeof client.lists>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.lists>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutListsIdFieldMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getListsIdActionsQueryKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}/actions', params, keyArgs] as const
}

export function getListsIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdActionsQueryKey>
  >({
    queryKey: getListsIdActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectListsIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['actions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIdActionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getListsIdBoardQueryKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}/board', params, keyArgs] as const
}

export function getListsIdBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdBoardQueryKey>
  >({
    queryKey: getListsIdBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .board.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectListsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['board']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIdBoardQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getListsIdCardsQueryKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{id}/cards', params] as const
}

export function getListsIdCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdCardsQueryKey>
  >({
    queryKey: getListsIdCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectListsIdCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['cards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIdCardsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getMembersIdQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}', params, keyArgs] as const
}

export function getMembersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdQueryKey>
  >({
    queryKey: getMembersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMembersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutMembersIdMutationKey() {
  return ['members', '/members/{id}', 'PUT'] as const
}

export function getPutMembersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['put']>[0]
      options?: Parameters<ReturnType<typeof client.members>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['put']>[0]
          options?: Parameters<ReturnType<typeof client.members>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMembersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMembersIdFieldQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
) {
  return ['members', '/members/{id}/{field}', params, params2] as const
}

export function getMembersIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdFieldQueryKey>
  >({
    queryKey: getMembersIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.members>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getMembersIdActionsQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/actions', params, keyArgs] as const
}

export function getMembersIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdActionsQueryKey>
  >({
    queryKey: getMembersIdActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['actions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMembersIdActionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getMembersIdBoardBackgroundsQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/boardBackgrounds', params, keyArgs] as const
}

export function getMembersIdBoardBackgroundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdBoardBackgroundsQueryKey>
  >({
    queryKey: getMembersIdBoardBackgroundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdBoardBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdBoardBackgroundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdBoardBackgroundsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostMembersIdBoardBackgroundsMutationKey() {
  return ['members', '/members/{id}/boardBackgrounds', 'POST'] as const
}

export function getPostMembersIdBoardBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdBoardBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardBackgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdBoardBackgrounds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['boardBackgrounds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMembersIdBoardBackgroundsMutationOptions<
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

export function getMembersIdBoardBackgroundsIdBackgroundQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'members',
    '/members/{id}/boardBackgrounds/{idBackground}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMembersIdBoardBackgroundsIdBackgroundQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdBoardBackgroundsIdBackgroundQueryKey>
  >({
    queryKey: getMembersIdBoardBackgroundsIdBackgroundQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdBoardBackgroundsIdBackground<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdBoardBackgroundsIdBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdBoardBackgroundsIdBackgroundQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutMembersIdBoardBackgroundsIdBackgroundMutationKey() {
  return ['members', '/members/{id}/boardBackgrounds/{idBackground}', 'PUT'] as const
}

export function getPutMembersIdBoardBackgroundsIdBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdBoardBackgroundsIdBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['put']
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
    const mutationDefaults = getPutMembersIdBoardBackgroundsIdBackgroundMutationOptions<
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

export function getDeleteMembersIdBoardBackgroundsIdBackgroundMutationKey() {
  return ['members', '/members/{id}/boardBackgrounds/{idBackground}', 'DELETE'] as const
}

export function getDeleteMembersIdBoardBackgroundsIdBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdBoardBackgroundsIdBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .boardBackgrounds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMembersIdBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['boardBackgrounds']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardBackgrounds']>['delete']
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
    const mutationDefaults = getDeleteMembersIdBoardBackgroundsIdBackgroundMutationOptions<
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

export function getMembersIdBoardStarsQueryKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/boardStars', params] as const
}

export function getMembersIdBoardStarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdBoardStarsQueryKey>
  >({
    queryKey: getMembersIdBoardStarsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardStars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdBoardStars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdBoardStarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['boardStars']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdBoardStarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostMembersIdBoardStarsMutationKey() {
  return ['members', '/members/{id}/boardStars', 'POST'] as const
}

export function getPostMembersIdBoardStarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdBoardStarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardStars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdBoardStars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardStars']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['boardStars']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMembersIdBoardStarsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMembersIdBoardStarsIdStarQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return ['members', '/members/{id}/boardStars/{idStar}', params, params2] as const
}

export function getMembersIdBoardStarsIdStarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdBoardStarsIdStarQueryKey>
  >({
    queryKey: getMembersIdBoardStarsIdStarQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardStars(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdBoardStarsIdStar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdBoardStarsIdStarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdBoardStarsIdStarQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutMembersIdBoardStarsIdStarMutationKey() {
  return ['members', '/members/{id}/boardStars/{idStar}', 'PUT'] as const
}

export function getPutMembersIdBoardStarsIdStarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdBoardStarsIdStarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardStars(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdBoardStarsIdStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['put']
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
    const mutationDefaults = getPutMembersIdBoardStarsIdStarMutationOptions<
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

export function getDeleteMembersIdBoardStarsIdStarMutationKey() {
  return ['members', '/members/{id}/boardStars/{idStar}', 'DELETE'] as const
}

export function getDeleteMembersIdBoardStarsIdStarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['boardStars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdBoardStarsIdStarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).boardStars(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMembersIdBoardStarsIdStar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['boardStars']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['boardStars']>['delete']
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
    const mutationDefaults = getDeleteMembersIdBoardStarsIdStarMutationOptions<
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

export function getMembersIdBoardsQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/boards', params, keyArgs] as const
}

export function getMembersIdBoardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdBoardsQueryKey>
  >({
    queryKey: getMembersIdBoardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdBoards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['boards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMembersIdBoardsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getMembersIdBoardsInvitedQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/boardsInvited', params, keyArgs] as const
}

export function getMembersIdBoardsInvitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdBoardsInvitedQueryKey>
  >({
    queryKey: getMembersIdBoardsInvitedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .boardsInvited.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdBoardsInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['boardsInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdBoardsInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['boardsInvited']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdBoardsInvitedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMembersIdCardsQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/cards', params, keyArgs] as const
}

export function getMembersIdCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCardsQueryKey>
  >({
    queryKey: getMembersIdCardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['cards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMembersIdCardsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getMembersIdCustomBoardBackgroundsQueryKey(
  params: Parameters<typeof client.members>[0],
) {
  return ['members', '/members/{id}/customBoardBackgrounds', params] as const
}

export function getMembersIdCustomBoardBackgroundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCustomBoardBackgroundsQueryKey>
  >({
    queryKey: getMembersIdCustomBoardBackgroundsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCustomBoardBackgrounds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCustomBoardBackgroundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdCustomBoardBackgroundsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostMembersIdCustomBoardBackgroundsMutationKey() {
  return ['members', '/members/{id}/customBoardBackgrounds', 'POST'] as const
}

export function getPostMembersIdCustomBoardBackgroundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdCustomBoardBackgroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdCustomBoardBackgrounds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.members>['customBoardBackgrounds']['post']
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
    const mutationDefaults = getPostMembersIdCustomBoardBackgroundsMutationOptions<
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

export function getMembersIdCustomBoardBackgroundsIdBackgroundQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
) {
  return [
    'members',
    '/members/{id}/customBoardBackgrounds/{idBackground}',
    params,
    params2,
  ] as const
}

export function getMembersIdCustomBoardBackgroundsIdBackgroundQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCustomBoardBackgroundsIdBackgroundQueryKey>
  >({
    queryKey: getMembersIdCustomBoardBackgroundsIdBackgroundQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCustomBoardBackgroundsIdBackground<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCustomBoardBackgroundsIdBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdCustomBoardBackgroundsIdBackgroundQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutMembersIdCustomBoardBackgroundsIdBackgroundMutationKey() {
  return ['members', '/members/{id}/customBoardBackgrounds/{idBackground}', 'PUT'] as const
}

export function getPutMembersIdCustomBoardBackgroundsIdBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdCustomBoardBackgroundsIdBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdCustomBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['put']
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
    const mutationDefaults = getPutMembersIdCustomBoardBackgroundsIdBackgroundMutationOptions<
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

export function getDeleteMembersIdCustomBoardBackgroundsIdBackgroundMutationKey() {
  return ['members', '/members/{id}/customBoardBackgrounds/{idBackground}', 'DELETE'] as const
}

export function getDeleteMembersIdCustomBoardBackgroundsIdBackgroundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdCustomBoardBackgroundsIdBackgroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customBoardBackgrounds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMembersIdCustomBoardBackgroundsIdBackground<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['customBoardBackgrounds']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customBoardBackgrounds']>['delete']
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
    const mutationDefaults = getDeleteMembersIdCustomBoardBackgroundsIdBackgroundMutationOptions<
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

export function getMembersIdCustomEmojiQueryKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/customEmoji', params] as const
}

export function getMembersIdCustomEmojiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCustomEmojiQueryKey>
  >({
    queryKey: getMembersIdCustomEmojiQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customEmoji.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCustomEmoji<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCustomEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['customEmoji']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdCustomEmojiQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostMembersIdCustomEmojiMutationKey() {
  return ['members', '/members/{id}/customEmoji', 'POST'] as const
}

export function getPostMembersIdCustomEmojiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdCustomEmojiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).customEmoji.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdCustomEmoji<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customEmoji']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['customEmoji']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMembersIdCustomEmojiMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMembersIdCustomEmojiIdEmojiQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/customEmoji/{idEmoji}', params, params2, keyArgs] as const
}

export function getMembersIdCustomEmojiIdEmojiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCustomEmojiIdEmojiQueryKey>
  >({
    queryKey: getMembersIdCustomEmojiIdEmojiQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customEmoji(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCustomEmojiIdEmoji<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['customEmoji']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCustomEmojiIdEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['customEmoji']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdCustomEmojiIdEmojiQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getMembersIdCustomStickersQueryKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/customStickers', params] as const
}

export function getMembersIdCustomStickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCustomStickersQueryKey>
  >({
    queryKey: getMembersIdCustomStickersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customStickers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCustomStickers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCustomStickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['customStickers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdCustomStickersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostMembersIdCustomStickersMutationKey() {
  return ['members', '/members/{id}/customStickers', 'POST'] as const
}

export function getPostMembersIdCustomStickersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdCustomStickersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).customStickers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdCustomStickers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['customStickers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['customStickers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMembersIdCustomStickersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMembersIdCustomStickersIdStickerQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/customStickers/{idSticker}', params, params2, keyArgs] as const
}

export function getMembersIdCustomStickersIdStickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdCustomStickersIdStickerQueryKey>
  >({
    queryKey: getMembersIdCustomStickersIdStickerQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .customStickers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdCustomStickersIdSticker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdCustomStickersIdStickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['customStickers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdCustomStickersIdStickerQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteMembersIdCustomStickersIdStickerMutationKey() {
  return ['members', '/members/{id}/customStickers/{idSticker}', 'DELETE'] as const
}

export function getDeleteMembersIdCustomStickersIdStickerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['customStickers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdCustomStickersIdStickerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .customStickers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMembersIdCustomStickersIdSticker<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['customStickers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['customStickers']>['delete']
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
    const mutationDefaults = getDeleteMembersIdCustomStickersIdStickerMutationOptions<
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

export function getMembersIdNotificationsQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/notifications', params, keyArgs] as const
}

export function getMembersIdNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdNotificationsQueryKey>
  >({
    queryKey: getMembersIdNotificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['notifications']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdNotificationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMembersIdOrganizationsQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/organizations', params, keyArgs] as const
}

export function getMembersIdOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdOrganizationsQueryKey>
  >({
    queryKey: getMembersIdOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .organizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['organizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['organizations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdOrganizationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMembersIdOrganizationsInvitedQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/organizationsInvited', params, keyArgs] as const
}

export function getMembersIdOrganizationsInvitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdOrganizationsInvitedQueryKey>
  >({
    queryKey: getMembersIdOrganizationsInvitedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .organizationsInvited.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdOrganizationsInvited<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['organizationsInvited']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdOrganizationsInvitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['organizationsInvited']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdOrganizationsInvitedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getMembersIdSavedSearchesQueryKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}/savedSearches', params] as const
}

export function getMembersIdSavedSearchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdSavedSearchesQueryKey>
  >({
    queryKey: getMembersIdSavedSearchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdSavedSearches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdSavedSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['savedSearches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdSavedSearchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostMembersIdSavedSearchesMutationKey() {
  return ['members', '/members/{id}/savedSearches', 'POST'] as const
}

export function getPostMembersIdSavedSearchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdSavedSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).savedSearches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdSavedSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['savedSearches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['savedSearches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMembersIdSavedSearchesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMembersIdSavedSearchesIdSearchQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return ['members', '/members/{id}/savedSearches/{idSearch}', params, params2] as const
}

export function getMembersIdSavedSearchesIdSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdSavedSearchesIdSearchQueryKey>
  >({
    queryKey: getMembersIdSavedSearchesIdSearchQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdSavedSearchesIdSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdSavedSearchesIdSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdSavedSearchesIdSearchQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutMembersIdSavedSearchesIdSearchMutationKey() {
  return ['members', '/members/{id}/savedSearches/{idSearch}', 'PUT'] as const
}

export function getPutMembersIdSavedSearchesIdSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdSavedSearchesIdSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).savedSearches(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdSavedSearchesIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['put']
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
    const mutationDefaults = getPutMembersIdSavedSearchesIdSearchMutationOptions<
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

export function getDeleteMembersIdSavedSearchesIdSearchMutationKey() {
  return ['members', '/members/{id}/savedSearches/{idSearch}', 'DELETE'] as const
}

export function getDeleteMembersIdSavedSearchesIdSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdSavedSearchesIdSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .savedSearches(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteMembersIdSavedSearchesIdSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['savedSearches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['savedSearches']>['delete']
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
    const mutationDefaults = getDeleteMembersIdSavedSearchesIdSearchMutationOptions<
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

export function getMembersIdTokensQueryKey(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members/{id}/tokens', params, keyArgs] as const
}

export function getMembersIdTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdTokensQueryKey>
  >({
    queryKey: getMembersIdTokensQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['tokens']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMembersIdTokensQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostMembersIdAvatarMutationKey() {
  return ['members', '/members/{id}/avatar', 'POST'] as const
}

export function getPostMembersIdAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['avatar']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['avatar']['post']>[0]
          options: Parameters<ReturnType<typeof client.members>['avatar']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMembersIdAvatarMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostMembersIdOneTimeMessagesDismissedMutationKey() {
  return ['members', '/members/{id}/oneTimeMessagesDismissed', 'POST'] as const
}

export function getPostMembersIdOneTimeMessagesDismissedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[0]
      options: Parameters<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersIdOneTimeMessagesDismissedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .oneTimeMessagesDismissed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMembersIdOneTimeMessagesDismissed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.members>['oneTimeMessagesDismissed']['post']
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
    const mutationDefaults = getPostMembersIdOneTimeMessagesDismissedMutationOptions<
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

export function getMembersIdNotificationChannelSettingsQueryKey(
  params: Parameters<typeof client.members>[0],
) {
  return ['members', '/members/{id}/notificationChannelSettings', params] as const
}

export function getMembersIdNotificationChannelSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdNotificationChannelSettingsQueryKey>
  >({
    queryKey: getMembersIdNotificationChannelSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .notificationChannelSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdNotificationChannelSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdNotificationChannelSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdNotificationChannelSettingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutMembersIdNotificationChannelSettingsMutationKey() {
  return ['members', '/members/{id}/notificationChannelSettings', 'PUT'] as const
}

export function getPutMembersIdNotificationChannelSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.members>['notificationChannelSettings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdNotificationChannelSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .notificationChannelSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdNotificationChannelSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.members>['notificationChannelSettings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.members>['notificationChannelSettings']['put']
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
    const mutationDefaults = getPutMembersIdNotificationChannelSettingsMutationOptions<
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

export function getMembersIdNotificationChannelSettingsChannelQueryKey(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
) {
  return [
    'members',
    '/members/{id}/notificationChannelSettings/{channel}',
    params,
    params2,
  ] as const
}

export function getMembersIdNotificationChannelSettingsChannelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdNotificationChannelSettingsChannelQueryKey>
  >({
    queryKey: getMembersIdNotificationChannelSettingsChannelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .notificationChannelSettings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMembersIdNotificationChannelSettingsChannel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdNotificationChannelSettingsChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMembersIdNotificationChannelSettingsChannelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutMembersIdNotificationChannelSettingsChannelMutationKey() {
  return ['members', '/members/{id}/notificationChannelSettings/{channel}', 'PUT'] as const
}

export function getPutMembersIdNotificationChannelSettingsChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdNotificationChannelSettingsChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .notificationChannelSettings(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdNotificationChannelSettingsChannel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>['put']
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
    const mutationDefaults = getPutMembersIdNotificationChannelSettingsChannelMutationOptions<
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

export function getPutMembersIdNotificationChannelSettingsChannelBlockedKeysMutationKey() {
  return [
    'members',
    '/members/{id}/notificationChannelSettings/{channel}/{blockedKeys}',
    'PUT',
  ] as const
}

export function getPutMembersIdNotificationChannelSettingsChannelBlockedKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  params2: Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembersIdNotificationChannelSettingsChannelBlockedKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .members(params)
        .notificationChannelSettings(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutMembersIdNotificationChannelSettingsChannelBlockedKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.members>[0],
  params2: () => Parameters<ReturnType<typeof client.members>['notificationChannelSettings']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.members>['notificationChannelSettings']>
            >['put']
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
      getPutMembersIdNotificationChannelSettingsChannelBlockedKeysMutationOptions<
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

export function getNotificationsIdQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}', params, keyArgs] as const
}

export function getNotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdQueryKey>
  >({
    queryKey: getNotificationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'PUT'] as const
}

export function getPutNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notifications>['put']>[0]
          options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNotificationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsIdFieldQueryKey(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
) {
  return ['notifications', '/notifications/{id}/{field}', params, params2] as const
}

export function getNotificationsIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  params2: Parameters<ReturnType<typeof client.notifications>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdFieldQueryKey>
  >({
    queryKey: getNotificationsIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  params2: () => Parameters<ReturnType<typeof client.notifications>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.notifications>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPostNotificationsAllReadMutationKey() {
  return ['notifications', '/notifications/all/read', 'POST'] as const
}

export function getPostNotificationsAllReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.all.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.all.read.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.notifications.all.read.post>[0]
      options?: Parameters<typeof client.notifications.all.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsAllReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.all.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNotificationsAllRead<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.all.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.all.read.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.notifications.all.read.post>[0]
          options?: Parameters<typeof client.notifications.all.read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsAllReadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutNotificationsIdUnreadMutationKey() {
  return ['notifications', '/notifications/{id}/unread', 'PUT'] as const
}

export function getPutNotificationsIdUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsIdUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).unread.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutNotificationsIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['unread']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[0]
          options?: Parameters<ReturnType<typeof client.notifications>['unread']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNotificationsIdUnreadMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsIdBoardQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/board', params, keyArgs] as const
}

export function getNotificationsIdBoardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdBoardQueryKey>
  >({
    queryKey: getNotificationsIdBoardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .board.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdBoard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['board']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['board']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdBoardQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNotificationsIdCardQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/card', params, keyArgs] as const
}

export function getNotificationsIdCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdCardQueryKey>
  >({
    queryKey: getNotificationsIdCardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .card.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['card']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdCardQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNotificationsIdListQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/list', params, keyArgs] as const
}

export function getNotificationsIdListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdListQueryKey>
  >({
    queryKey: getNotificationsIdListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['list']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdListQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNotificationsIdMemberQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/member', params, keyArgs] as const
}

export function getNotificationsIdMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdMemberQueryKey>
  >({
    queryKey: getNotificationsIdMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .member.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['member']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdMemberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNotificationsIdMemberCreatorQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/memberCreator', params, keyArgs] as const
}

export function getNotificationsIdMemberCreatorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdMemberCreatorQueryKey>
  >({
    queryKey: getNotificationsIdMemberCreatorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .memberCreator.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdMemberCreator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['memberCreator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdMemberCreatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['memberCreator']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdMemberCreatorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNotificationsIdOrganizationQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/organization', params, keyArgs] as const
}

export function getNotificationsIdOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdOrganizationQueryKey>
  >({
    queryKey: getNotificationsIdOrganizationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsIdOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['organization']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsIdOrganizationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function getPostOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.organizations.post>[0]
      options: Parameters<typeof client.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.organizations.post>[0]
          options: Parameters<typeof client.organizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrganizationsIdQueryKey(params: Parameters<typeof client.organizations>[0]) {
  return ['organizations', '/organizations/{id}', params] as const
}

export function getOrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdQueryKey>
  >({
    queryKey: getOrganizationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutOrganizationsIdMutationKey() {
  return ['organizations', '/organizations/{id}', 'PUT'] as const
}

export function getPutOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganizationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteOrganizationsIdMutationKey() {
  return ['organizations', '/organizations/{id}', 'DELETE'] as const
}

export function getDeleteOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrganizationsIdFieldQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
) {
  return ['organizations', '/organizations/{id}/{field}', params, params2] as const
}

export function getOrganizationsIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdFieldQueryKey>
  >({
    queryKey: getOrganizationsIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getOrganizationsIdActionsQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/actions', params] as const
}

export function getOrganizationsIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdActionsQueryKey>
  >({
    queryKey: getOrganizationsIdActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['actions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdActionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getOrganizationsIdBoardsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/boards', params, keyArgs] as const
}

export function getOrganizationsIdBoardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdBoardsQueryKey>
  >({
    queryKey: getOrganizationsIdBoardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .boards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdBoards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['boards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['boards']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdBoardsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getOrganizationsIdExportsQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/exports', params] as const
}

export function getOrganizationsIdExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['exports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdExportsQueryKey>
  >({
    queryKey: getOrganizationsIdExportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .exports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['exports']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdExportsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostOrganizationsIdExportsMutationKey() {
  return ['organizations', '/organizations/{id}/exports', 'POST'] as const
}

export function getPostOrganizationsIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrganizationsIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['exports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['exports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsIdExportsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrganizationsIdMembersQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/members', params] as const
}

export function getOrganizationsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdMembersQueryKey>
  >({
    queryKey: getOrganizationsIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutOrganizationsIdMembersMutationKey() {
  return ['organizations', '/organizations/{id}/members', 'PUT'] as const
}

export function getPutOrganizationsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).members.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOrganizationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['members']['put']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['members']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganizationsIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrganizationsIdMembershipsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/memberships', params, keyArgs] as const
}

export function getOrganizationsIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdMembershipsQueryKey>
  >({
    queryKey: getOrganizationsIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getOrganizationsIdMembershipsIdMembershipQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{id}/memberships/{idMembership}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsIdMembershipsIdMembershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdMembershipsIdMembershipQueryKey>
  >({
    queryKey: getOrganizationsIdMembershipsIdMembershipQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdMembershipsIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdMembershipsIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['memberships']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdMembershipsIdMembershipQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getOrganizationsIdPluginDataQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/pluginData', params] as const
}

export function getOrganizationsIdPluginDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['pluginData']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdPluginDataQueryKey>
  >({
    queryKey: getOrganizationsIdPluginDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .pluginData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdPluginData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['pluginData']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdPluginDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['pluginData']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdPluginDataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getOrganizationsIdTagsQueryKey(params: Parameters<typeof client.organizations>[0]) {
  return ['organizations', '/organizations/{id}/tags', params] as const
}

export function getOrganizationsIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdTagsQueryKey>
  >({
    queryKey: getOrganizationsIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['tags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostOrganizationsIdTagsMutationKey() {
  return ['organizations', '/organizations/{id}/tags', 'POST'] as const
}

export function getPostOrganizationsIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrganizationsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutOrganizationsIdMembersIdMemberMutationKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}', 'PUT'] as const
}

export function getPutOrganizationsIdMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOrganizationsIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['put']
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
    const mutationDefaults = getPutOrganizationsIdMembersIdMemberMutationOptions<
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

export function getDeleteOrganizationsIdMembersIdMemberMutationKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}', 'DELETE'] as const
}

export function getDeleteOrganizationsIdMembersIdMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdMembersIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsIdMembersIdMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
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
    const mutationDefaults = getDeleteOrganizationsIdMembersIdMemberMutationOptions<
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

export function getPutOrganizationsIdMembersIdMemberDeactivatedMutationKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}/deactivated', 'PUT'] as const
}

export function getPutOrganizationsIdMembersIdMemberDeactivatedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdMembersIdMemberDeactivatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .deactivated.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOrganizationsIdMembersIdMemberDeactivated<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['deactivated']['put']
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
    const mutationDefaults = getPutOrganizationsIdMembersIdMemberDeactivatedMutationOptions<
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

export function getPostOrganizationsIdLogoMutationKey() {
  return ['organizations', '/organizations/{id}/logo', 'POST'] as const
}

export function getPostOrganizationsIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrganizationsIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['logo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsIdLogoMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteOrganizationsIdLogoMutationKey() {
  return ['organizations', '/organizations/{id}/logo', 'DELETE'] as const
}

export function getDeleteOrganizationsIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganizationsIdLogoMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteOrganizationsIdMembersIdMemberAllMutationKey() {
  return ['organizations', '/organizations/{id}/members/{idMember}/all', 'DELETE'] as const
}

export function getDeleteOrganizationsIdMembersIdMemberAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdMembersIdMemberAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsIdMembersIdMemberAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['members']>['all']['delete']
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
    const mutationDefaults = getDeleteOrganizationsIdMembersIdMemberAllMutationOptions<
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

export function getDeleteOrganizationsIdPrefsAssociatedDomainMutationKey() {
  return ['organizations', '/organizations/{id}/prefs/associatedDomain', 'DELETE'] as const
}

export function getDeleteOrganizationsIdPrefsAssociatedDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdPrefsAssociatedDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.associatedDomain.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsIdPrefsAssociatedDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['prefs']['associatedDomain']['delete']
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
    const mutationDefaults = getDeleteOrganizationsIdPrefsAssociatedDomainMutationOptions<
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

export function getDeleteOrganizationsIdPrefsOrgInviteRestrictMutationKey() {
  return ['organizations', '/organizations/{id}/prefs/orgInviteRestrict', 'DELETE'] as const
}

export function getDeleteOrganizationsIdPrefsOrgInviteRestrictMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdPrefsOrgInviteRestrictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .prefs.orgInviteRestrict.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsIdPrefsOrgInviteRestrict<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['prefs']['orgInviteRestrict']['delete']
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
    const mutationDefaults = getDeleteOrganizationsIdPrefsOrgInviteRestrictMutationOptions<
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

export function getDeleteOrganizationsIdTagsIdTagMutationKey() {
  return ['organizations', '/organizations/{id}/tags/{idTag}', 'DELETE'] as const
}

export function getDeleteOrganizationsIdTagsIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdTagsIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrganizationsIdTagsIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['tags']>['delete']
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
    const mutationDefaults = getDeleteOrganizationsIdTagsIdTagMutationOptions<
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

export function getOrganizationsIdNewBillableGuestsIdBoardQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['newBillableGuests']>[0],
) {
  return [
    'organizations',
    '/organizations/{id}/newBillableGuests/{idBoard}',
    params,
    params2,
  ] as const
}

export function getOrganizationsIdNewBillableGuestsIdBoardQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['newBillableGuests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdNewBillableGuestsIdBoardQueryKey>
  >({
    queryKey: getOrganizationsIdNewBillableGuestsIdBoardQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .newBillableGuests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsIdNewBillableGuestsIdBoard<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['newBillableGuests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdNewBillableGuestsIdBoardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['newBillableGuests']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsIdNewBillableGuestsIdBoardQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPluginsIdIndexQueryKey(params: Parameters<typeof client.plugins>[0]) {
  return ['plugins', '/plugins/{id}/', params] as const
}

export function getPluginsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsIdIndexQueryKey>
  >({
    queryKey: getPluginsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plugins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPluginsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutPluginsIdIndexMutationKey() {
  return ['plugins', '/plugins/{id}/', 'PUT'] as const
}

export function getPutPluginsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plugins>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.plugins>['put']>[0]
      options?: Parameters<ReturnType<typeof client.plugins>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPluginsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plugins(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPluginsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plugins>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.plugins>['put']>[0]
          options?: Parameters<ReturnType<typeof client.plugins>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPluginsIdIndexMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPluginsIdPluginListingsMutationKey() {
  return ['plugins', '/plugins/{idPlugin}/listings', 'POST'] as const
}

export function getPostPluginsIdPluginListingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plugins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsIdPluginListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plugins(params).listings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPluginsIdPluginListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plugins>['listings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.plugins>['listings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPluginsIdPluginListingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPluginsIdComplianceMemberPrivacyQueryKey(
  params: Parameters<typeof client.plugins>[0],
) {
  return ['plugins', '/plugins/{id}/compliance/memberPrivacy', params] as const
}

export function getPluginsIdComplianceMemberPrivacyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsIdComplianceMemberPrivacyQueryKey>
  >({
    queryKey: getPluginsIdComplianceMemberPrivacyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plugins(params)
        .compliance.memberPrivacy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPluginsIdComplianceMemberPrivacy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsIdComplianceMemberPrivacyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['compliance']['memberPrivacy']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPluginsIdComplianceMemberPrivacyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutPluginsIdPluginListingsIdListingMutationKey() {
  return ['plugins', '/plugins/{idPlugin}/listings/{idListing}', 'PUT'] as const
}

export function getPutPluginsIdPluginListingsIdListingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plugins>[0],
  params2: Parameters<ReturnType<typeof client.plugins>['listings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPluginsIdPluginListingsIdListingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plugins(params).listings(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutPluginsIdPluginListingsIdListing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.plugins>[0],
  params2: () => Parameters<ReturnType<typeof client.plugins>['listings']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.plugins>['listings']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPluginsIdPluginListingsIdListingMutationOptions<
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

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSearchMembersIndexQueryKey(
  options: Parameters<typeof client.search.members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/members/', keyArgs] as const
}

export function getSearchMembersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(options: Parameters<typeof client.search.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMembersIndexQueryKey>
  >({
    queryKey: getSearchMembersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearchMembersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.members.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchMembersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.members.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchMembersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTokensTokenQueryKey(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}', params, keyArgs] as const
}

export function getTokensTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenQueryKey>
  >({
    queryKey: getTokensTokenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tokens>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokensTokenQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTokensTokenMemberQueryKey(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/{token}/member', params, keyArgs] as const
}

export function getTokensTokenMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenMemberQueryKey>
  >({
    queryKey: getTokensTokenMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .member.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTokensTokenMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tokens>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['member']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokensTokenMemberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getTokensTokenWebhooksQueryKey(params: Parameters<typeof client.tokens>[0]) {
  return ['tokens', '/tokens/{token}/webhooks', params] as const
}

export function getTokensTokenWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenWebhooksQueryKey>
  >({
    queryKey: getTokensTokenWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTokensTokenWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tokens>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['webhooks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTokensTokenWebhooksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostTokensTokenWebhooksMutationKey() {
  return ['tokens', '/tokens/{token}/webhooks', 'POST'] as const
}

export function getPostTokensTokenWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
      options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokensTokenWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTokensTokenWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tokens>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[0]
          options: Parameters<ReturnType<typeof client.tokens>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTokensTokenWebhooksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTokensTokenWebhooksIdWebhookQueryKey(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
) {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', params, params2] as const
}

export function getTokensTokenWebhooksIdWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenWebhooksIdWebhookQueryKey>
  >({
    queryKey: getTokensTokenWebhooksIdWebhookQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTokensTokenWebhooksIdWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tokens>[0],
  params2: () => Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenWebhooksIdWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTokensTokenWebhooksIdWebhookQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutTokensTokenWebhooksIdWebhookMutationKey() {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', 'PUT'] as const
}

export function getPutTokensTokenWebhooksIdWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTokensTokenWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).webhooks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tokens>[0],
  params2: () => Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTokensTokenWebhooksIdWebhookMutationOptions<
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

export function getDeleteTokensTokenWebhooksIdWebhookMutationKey() {
  return ['tokens', '/tokens/{token}/webhooks/{idWebhook}', 'DELETE'] as const
}

export function getDeleteTokensTokenWebhooksIdWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  params2: Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokensTokenWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTokensTokenWebhooksIdWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tokens>[0],
  params2: () => Parameters<ReturnType<typeof client.tokens>['webhooks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tokens>['webhooks']>['delete']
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
    const mutationDefaults = getDeleteTokensTokenWebhooksIdWebhookMutationOptions<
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

export function getDeleteTokensTokenIndexMutationKey() {
  return ['tokens', '/tokens/{token}/', 'DELETE'] as const
}

export function getDeleteTokensTokenIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokensTokenIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTokensTokenIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tokens>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTokensTokenIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostWebhooksIndexMutationKey() {
  return ['webhooks', '/webhooks/', 'POST'] as const
}

export function getPostWebhooksIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.post>[0]
      options: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.post>[0]
          options: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhooksIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhooksIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{id}', params] as const
}

export function getWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdQueryKey>
  >({
    queryKey: getWebhooksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function getPutWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWebhooksIdMutationOptions<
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
    mutationKey: getDeleteWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhooksIdFieldQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return ['webhooks', '/webhooks/{id}/{field}', params, params2] as const
}

export function getWebhooksIdFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdFieldQueryKey>
  >({
    queryKey: getWebhooksIdFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooksIdField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebhooksIdFieldQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}
