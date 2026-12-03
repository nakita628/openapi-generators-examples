import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getSeerKey() {
  return ['seer'] as const
}

export function getSentryAppInstallationsKey() {
  return ['sentry-app-installations'] as const
}

export function getSentryAppsKey() {
  return ['sentry-apps'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOrganizationsIndexQueryKey(
  options?: Parameters<typeof client.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/', keyArgs] as const
}

export function getOrganizationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIndexQueryKey>
  >({
    queryKey: getOrganizationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id_or_slug}/', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdOrSlugIndexQueryOptions<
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
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIndex<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdOrSlugIndexMutationOptions<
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
      body: Parameters<ReturnType<typeof client.organizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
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
    const mutationDefaults = getPutOrganizationsOrganizationIdOrSlugIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['agents']['conversations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/agents/conversations/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['agents']['conversations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .agents.conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugAgentsConversationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['agents']['conversations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['agents']['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/agents/conversations/{conversation_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['agents']['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .agents.conversations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['agents']['conversations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['agents']['conversations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['agents']['conversations']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/artifactbundle/assemble/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .artifactbundle.assemble.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['artifactbundle']['assemble']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugAvailableActionsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['available-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/available-actions/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugAvailableActionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['available-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['available-actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['available-actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['available-actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugAvailableActionsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugAvailableActionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['available-actions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugAvailableActionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['available-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['available-actions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['available-actions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugAvailableActionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['available-actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugAvailableActionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugChunkUploadIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/chunk-upload/',
    params,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugChunkUploadIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['chunk-upload']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugChunkUploadIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugChunkUploadIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['chunk-upload'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugChunkUploadIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugChunkUploadIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['chunk-upload']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugChunkUploadIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugChunkUploadIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/chunk-upload/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugChunkUploadIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['chunk-upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['chunk-upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugChunkUploadIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params)['chunk-upload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugChunkUploadIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['chunk-upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['chunk-upload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['chunk-upload']['post']>[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugChunkUploadIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugCodeMappingsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['code-mappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/code-mappings/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugCodeMappingsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['code-mappings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugCodeMappingsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugCodeMappingsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['code-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugCodeMappingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugCodeMappingsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['code-mappings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugCodeMappingsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugCodeMappingsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/code-mappings/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugCodeMappingsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['code-mappings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['code-mappings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugCodeMappingsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['code-mappings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugCodeMappingsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['code-mappings']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['code-mappings']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugCodeMappingsIndexMutationOptions<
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

export function getPutOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/code-mappings/{config_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['code-mappings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['code-mappings'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['code-mappings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/code-mappings/{config_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['code-mappings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['code-mappings'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['code-mappings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['code-mappings']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/code-mappings/bulk/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['code-mappings'].bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['code-mappings']['bulk']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['codeowners-associations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/codeowners-associations/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['codeowners-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['codeowners-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['codeowners-associations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['codeowners-associations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['codeowners-associations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['codeowners-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['codeowners-associations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['codeowners-associations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['codeowners-associations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['config']['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/config/integrations/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['config']['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['config']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['config']['integrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['config']['integrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .config.integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugConfigIntegrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['config']['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['config']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['config']['integrations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['config']['integrations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugDashboardsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['dashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dashboards/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDashboardsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['dashboards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDashboardsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDashboardsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .dashboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDashboardsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDashboardsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['dashboards']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDashboardsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugDashboardsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/dashboards/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugDashboardsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['dashboards']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['dashboards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugDashboardsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugDashboardsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['dashboards']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['dashboards']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['dashboards']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugDashboardsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .dashboards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['dashboards']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .dashboards(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['dashboards']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .dashboards(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['dashboards']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/revisions/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .dashboards(params2)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['dashboards']
                >['revisions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/revisions/{revision_id}/restore/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
        >['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
        >['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .dashboards(params2)
        .revisions(params3)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['dashboards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
                >['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['dashboards']>['revisions']
              >['restore']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugDetectorsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['detectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/detectors/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDetectorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['detectors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDetectorsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDetectorsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .detectors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDetectorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDetectorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['detectors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDetectorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugDetectorsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/detectors/', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdOrSlugDetectorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['detectors']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['detectors']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugDetectorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).detectors.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugDetectorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['detectors']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['detectors']['put']>[1]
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
    const mutationDefaults = getPutOrganizationsOrganizationIdOrSlugDetectorsIndexMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOrSlugDetectorsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/detectors/', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugDetectorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['detectors']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['detectors']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugDetectorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).detectors.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugDetectorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['detectors']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['detectors']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['detectors']['delete']>[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugDetectorsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/detectors/{detector_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .detectors(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['detectors']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/detectors/{detector_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .detectors(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['detectors']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/detectors/{detector_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .detectors(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['detectors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['detectors']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['discover']['saved']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/discover/saved/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['discover']['saved']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .discover.saved.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDiscoverSavedIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['discover']['saved']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugDiscoverSavedIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/discover/saved/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugDiscoverSavedIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['discover']['saved']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['discover']['saved']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugDiscoverSavedIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).discover.saved.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugDiscoverSavedIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['discover']['saved']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['discover']['saved']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['discover']['saved']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugDiscoverSavedIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/discover/saved/{query_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .discover.saved(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/discover/saved/{query_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .discover.saved(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/discover/saved/{query_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .discover.saved(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['discover']['saved']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['discover']['saved']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugDsnLookupIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['dsn-lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/dsn-lookup/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugDsnLookupIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dsn-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dsn-lookup']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['dsn-lookup']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['dsn-lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugDsnLookupIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugDsnLookupIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['dsn-lookup'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugDsnLookupIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dsn-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['dsn-lookup']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['dsn-lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugDsnLookupIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['dsn-lookup']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugDsnLookupIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugEnvironmentsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/environments/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugEnvironmentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['environments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['environments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugEnvironmentsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugEnvironmentsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugEnvironmentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['environments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['environments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugEnvironmentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['environments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugEnvironmentsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['eventids']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/eventids/{event_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['eventids']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .eventids(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugEventidsEventIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['eventids']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['eventids']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugEventsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/events/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugEventsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugEventsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .events.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugEventsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugEventsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugEventsDroppedIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['events-dropped']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/events-dropped/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugEventsDroppedIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events-dropped']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events-dropped']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['events-dropped']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['events-dropped']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventsDroppedIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugEventsDroppedIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['events-dropped'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugEventsDroppedIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events-dropped']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events-dropped']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['events-dropped']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventsDroppedIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['events-dropped']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugEventsDroppedIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['events-timeseries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/events-timeseries/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events-timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['events-timeseries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['events-timeseries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['events-timeseries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['events-timeseries'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugEventsTimeseriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events-timeseries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['events-timeseries']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['events-timeseries']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['events-timeseries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugExternalUsersIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/external-users/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugExternalUsersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['external-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['external-users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['external-users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['external-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugExternalUsersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['external-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugExternalUsersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['external-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['external-users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['external-users']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['external-users']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugExternalUsersIndexMutationOptions<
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

export function getPutOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/external-users/{external_user_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['external-users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['external-users'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['external-users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['external-users']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/external-users/{external_user_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['external-users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['external-users'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['external-users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['external-users']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugFlagsLogsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['flags']['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/flags/logs/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugFlagsLogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['flags']['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugFlagsLogsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugFlagsLogsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .flags.logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugFlagsLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugFlagsLogsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['flags']['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugFlagsLogsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['flags']['logs']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/flags/logs/{flag_log_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['flags']['logs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .flags.logs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['flags']['logs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['flags']['logs']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugForwardingIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id_or_slug}/forwarding/', params] as const
}

export function getOrganizationsOrganizationIdOrSlugForwardingIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['forwarding']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugForwardingIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugForwardingIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .forwarding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugForwardingIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugForwardingIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['forwarding']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugForwardingIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugForwardingIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/forwarding/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugForwardingIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['forwarding']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['forwarding']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugForwardingIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).forwarding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugForwardingIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['forwarding']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['forwarding']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['forwarding']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugForwardingIndexMutationOptions<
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

export function getPutOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/forwarding/{data_forwarder_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['forwarding']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .forwarding(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['forwarding']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['forwarding']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/forwarding/{data_forwarder_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['forwarding']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .forwarding(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['forwarding']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['forwarding']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['group-search-views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/group-search-views/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['group-search-views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['group-search-views']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['group-search-views']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['group-search-views']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['group-search-views'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugGroupSearchViewsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['group-search-views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['group-search-views']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['group-search-views']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['group-search-views']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/group-search-views/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['group-search-views']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['group-search-views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['group-search-views']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['group-search-views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['group-search-views'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugGroupSearchViewsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['group-search-views']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['group-search-views']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['group-search-views']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['group-search-views']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugIntegrationsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/integrations/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['integrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['integrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIntegrationsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIntegrationsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIntegrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['integrations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['integrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIntegrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['integrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIntegrationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/integrations/{integration_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .integrations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['integrations']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/integrations/{integration_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .integrations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['integrations']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['integrations']>['channel-validate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/integrations/{integration_id}/channel-validate/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['integrations']
        >['channel-validate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['integrations']
        >['channel-validate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['integrations']>['channel-validate']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['integrations']
          >['channel-validate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .integrations(params2)
        ['channel-validate'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['integrations']
        >['channel-validate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['integrations']
        >['channel-validate']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['integrations']
                >['channel-validate']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['integrations']>['channel-validate']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/integrations/{integration_id}/channels/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .integrations(params2)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['integrations']
                >['channels']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['integrations']>['channels']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/integrations/{integration_id}/repos/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .integrations(params2)
        .repos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['integrations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['integrations']>['repos']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['issues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['issues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['issues']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugIssuesIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/issues/', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdOrSlugIssuesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['issues']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['issues']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugIssuesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).issues.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugIssuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['issues']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['issues']['put']>[1]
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
    const mutationDefaults = getPutOrganizationsOrganizationIdOrSlugIssuesIndexMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/issues/', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['issues']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['issues']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugIssuesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).issues.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugIssuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['issues']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['issues']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['issues']['delete']>[1]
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
    const mutationDefaults = getDeleteOrganizationsOrganizationIdOrSlugIssuesIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugMembersIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugMembersIndexQueryOptions<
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
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugMembersIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugMembersIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugMembersIndex<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugMembersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugMembersIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugMembersIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/members/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugMembersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugMembersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugMembersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['members']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugMembersIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/{member_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugMembersMemberIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/{member_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationOptions<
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
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugMembersMemberIdIndex<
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
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/{member_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationOptions<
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
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationKey(),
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

export function createDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndex<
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
      ReturnType<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .teams(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
              >['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .teams(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
              >['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .members(params2)
        .teams(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['members']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['members']>['teams']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugMonitorsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['monitors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/monitors/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugMonitorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['monitors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugMonitorsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugMonitorsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .monitors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugMonitorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugMonitorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['monitors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugMonitorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugMonitorsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/monitors/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugMonitorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['monitors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['monitors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugMonitorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).monitors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugMonitorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['monitors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['monitors']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['monitors']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugMonitorsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .monitors(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['monitors']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .monitors(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['monitors']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .monitors(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['monitors']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .monitors(params2)
        .checkins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['monitors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['monitors']>['checkins']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugNotebooksIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/notebooks/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugNotebooksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['notebooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['notebooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['notebooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['notebooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugNotebooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).notebooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugNotebooksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['notebooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['notebooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['notebooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['notebooks']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugNotebooksIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .notebooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notebooks(params2)
        .blocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/{block_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notebooks(params2)
        .blocks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
              >['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/{block_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notebooks(params2)
        .blocks(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/order/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['order']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['order']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['order']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['order']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notebooks(params2)
        .blocks.order.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notebooks']>['blocks']['order']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notebooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['notebooks']
                >['blocks']['order']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['notebooks']
              >['blocks']['order']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['notebooks']
              >['blocks']['order']['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['notifications']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notifications/actions/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['notifications']['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .notifications.actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugNotificationsActionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['notifications']['actions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugNotificationsActionsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notifications/actions/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugNotificationsActionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['notifications']['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['notifications']['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugNotificationsActionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notifications.actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugNotificationsActionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['notifications']['actions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['notifications']['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['notifications']['actions']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugNotificationsActionsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .notifications.actions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['notifications']['actions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notifications.actions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['notifications']['actions']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .notifications.actions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['notifications']['actions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['notifications']['actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['notifications']['actions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['notifications']['actions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['notifications']['actions']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/org-auth-tokens/',
    params,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['org-auth-tokens'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugOrgAuthTokensIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/org-auth-tokens/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['org-auth-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugOrgAuthTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['org-auth-tokens']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/org-auth-tokens/{token_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['org-auth-tokens'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['org-auth-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['org-auth-tokens']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/{artifact_id}/install-details/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['install-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['install-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.organizations>['preprodartifacts']
    >['install-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']
          >['install-details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts(params2)
        ['install-details'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['install-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['install-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['preprodartifacts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['preprodartifacts']
                >['install-details']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['preprodartifacts']
      >['install-details']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']>['size-analysis']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/{artifact_id}/size-analysis/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['size-analysis']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['size-analysis']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']>['size-analysis']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']
          >['size-analysis']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts(params2)
        ['size-analysis'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['size-analysis']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']
        >['size-analysis']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['preprodartifacts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['preprodartifacts']
                >['size-analysis']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['preprodartifacts']
      >['size-analysis']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts.snapshots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts.snapshots(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/archive/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
    >['archive']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['archive']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts.snapshots(params2)
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
                >['archive']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
      >['archive']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/archive/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts.snapshots(params2)
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['archive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
                >['archive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
              >['archive']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
              >['archive']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['images']
  >[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/images/{image_identifier}/',
    params,
    params2,
    params3,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['images']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['images']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['images']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['images']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
            >['images']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts.snapshots(params2)
        .images(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['images']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
          >['images']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']>['images']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
                  >['images']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']
        >['images']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']['latest-base']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/latest-base/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.organizations
        >['preprodartifacts']['snapshots']['latest-base']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.organizations
        >['preprodartifacts']['snapshots']['latest-base']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']['latest-base']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.organizations
          >['preprodartifacts']['snapshots']['latest-base']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .preprodartifacts.snapshots['latest-base'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.organizations
        >['preprodartifacts']['snapshots']['latest-base']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.organizations
        >['preprodartifacts']['snapshots']['latest-base']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.organizations
                >['preprodartifacts']['snapshots']['latest-base']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.organizations>['preprodartifacts']['snapshots']['latest-base']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugProfilingChunksIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/profiling/chunks/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugProfilingChunksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugProfilingChunksIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugProfilingChunksIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .profiling.chunks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugProfilingChunksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugProfilingChunksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['profiling']['chunks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugProfilingChunksIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/profiling/flamegraph/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .profiling.flamegraph.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['profiling']['flamegraph']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugProjectKeysIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['project-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/project-keys/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugProjectKeysIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['project-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['project-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['project-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['project-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugProjectKeysIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugProjectKeysIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['project-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugProjectKeysIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['project-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['project-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['project-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugProjectKeysIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['project-keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugProjectKeysIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugProjectsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/projects/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugProjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugProjectsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugProjectsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugProjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugProjectsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugProjectsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/projects/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugProjectsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugProjectsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugProjectsIndexMutationOptions<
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

export function getPostOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/projects/{project_id_or_slug}/detectors/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .projects(params2)
        .detectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['projects']>['detectors']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugRelayUsageIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id_or_slug}/relay_usage/', params] as const
}

export function getOrganizationsOrganizationIdOrSlugRelayUsageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['relay_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['relay_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['relay_usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['relay_usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugRelayUsageIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugRelayUsageIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .relay_usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugRelayUsageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['relay_usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['relay_usage']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['relay_usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugRelayUsageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['relay_usage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugRelayUsageIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.organizations>['release-threshold-statuses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/release-threshold-statuses/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['release-threshold-statuses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['release-threshold-statuses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.organizations>['release-threshold-statuses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['release-threshold-statuses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['release-threshold-statuses'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['release-threshold-statuses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['release-threshold-statuses']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['release-threshold-statuses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.organizations>['release-threshold-statuses']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['releases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['releases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['releases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugReleasesIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/releases/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugReleasesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['releases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['releases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugReleasesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).releases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugReleasesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['releases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['releases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['releases']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugReleasesIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugReleasesVersionIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugReleasesVersionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugReleasesVersionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/commits/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['releases']>['commits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/deploys/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .deploys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/deploys/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .deploys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['deploys']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/files/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/files/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['releases']>['files']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .files(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .files(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
              >['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['releases']>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .files(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['releases']>['files']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['previous-with-commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/previous-with-commits/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['releases']
        >['previous-with-commits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['releases']
        >['previous-with-commits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['previous-with-commits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['releases']
          >['previous-with-commits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        ['previous-with-commits'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['releases']
        >['previous-with-commits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['releases']
        >['previous-with-commits']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['releases']
                >['previous-with-commits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['releases']
      >['previous-with-commits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReplayCountIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['replay-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/replay-count/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReplayCountIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['replay-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplayCountIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReplayCountIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['replay-count'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReplayCountIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplayCountIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['replay-count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugReplayCountIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['replay-selectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/replay-selectors/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-selectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['replay-selectors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['replay-selectors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-selectors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['replay-selectors'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReplaySelectorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-selectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['replay-selectors']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['replay-selectors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['replay-selectors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReplaysIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['replays']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/replays/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReplaysIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['replays']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['replays']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplaysIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReplaysIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .replays.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReplaysIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['replays']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['replays']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplaysIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['replays']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReplaysIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['replays']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/replays/{replay_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['replays']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .replays(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReplaysReplayIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['replays']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['replays']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReposIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['repos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/repos/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReposIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['repos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReposIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReposIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .repos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReposIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReposIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['repos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReposIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['repos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/repos/{repo_id}/commits/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['repos']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .repos(params2)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['repos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['repos']>['commits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugReposSettingsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/repos/settings/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugReposSettingsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['repos']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['repos']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['repos']['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['repos']['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugReposSettingsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).repos.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugReposSettingsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['repos']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['repos']['settings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['repos']['settings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['repos']['settings']['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugReposSettingsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugScimV2GroupsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Groups',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2GroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2GroupsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2GroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2Groups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2GroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2GroupsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugScimV2GroupsMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Groups',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugScimV2GroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugScimV2GroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).scim.v2.Groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugScimV2Groups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['scim']['v2']['Groups']['post']
            >[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugScimV2GroupsMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlug<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Groups(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['scim']['v2']['Groups']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}',
    'PATCH',
  ] as const
}

export function getPatchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Groups(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Groups']>['patch']
            >[1]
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
    const mutationDefaults =
      getPatchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/ResourceTypes',
    params,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.ResourceTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2ResourceTypes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/ResourceTypes/{resource_type_name}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.ResourceTypes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['ResourceTypes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Schemas/{schema_uri}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Schemas(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUri<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Schemas']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/ServiceProviderConfig',
    params,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.ServiceProviderConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.organizations
                >['scim']['v2']['ServiceProviderConfig']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['scim']['v2']['ServiceProviderConfig']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugScimV2UsersQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Users',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2UsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2UsersQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2UsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2Users<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2UsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2UsersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugScimV2UsersMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Users',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugScimV2UsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugScimV2UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).scim.v2.Users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugScimV2Users<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['scim']['v2']['Users']['post']
            >[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugScimV2UsersMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugScimV2UsersMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}',
    'PATCH',
  ] as const
}

export function getPatchOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .scim.v2.Users(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOrganizationsOrganizationIdOrSlugScimV2UsersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['scim']['v2']['Users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['scim']['v2']['Users']>['patch']
            >[1]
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
    const mutationDefaults =
      getPatchOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['sentry-app-components']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/sentry-app-components/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-app-components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['sentry-app-components']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['sentry-app-components']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-app-components']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['sentry-app-components'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugSentryAppComponentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-app-components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['sentry-app-components']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['sentry-app-components']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['sentry-app-components']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugSentryAppsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id_or_slug}/sentry-apps/', params] as const
}

export function getOrganizationsOrganizationIdOrSlugSentryAppsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['sentry-apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugSentryAppsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugSentryAppsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['sentry-apps'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugSentryAppsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-apps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugSentryAppsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['sentry-apps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugSentryAppsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugSessionsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/sessions/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugSessionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugSessionsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugSessionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .sessions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugSessionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugSessionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugSessionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['shortids']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/shortids/{issue_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['shortids']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .shortids(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugShortidsIssueIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['shortids']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['shortids']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/starred-service-spans/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['starred-service-spans']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['starred-service-spans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['starred-service-spans'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugStarredServiceSpansIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['starred-service-spans']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['starred-service-spans']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/starred-service-spans/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organizations>['starred-service-spans']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.organizations>['starred-service-spans']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['starred-service-spans'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['starred-service-spans']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organizations>['starred-service-spans']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.organizations>['starred-service-spans']['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugStatsSummaryIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['stats-summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/stats-summary/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugStatsSummaryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats-summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats-summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['stats-summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['stats-summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugStatsSummaryIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugStatsSummaryIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['stats-summary'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugStatsSummaryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats-summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats-summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['stats-summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugStatsSummaryIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['stats-summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugStatsSummaryIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugStatsV2IndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['stats_v2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/stats_v2/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugStatsV2IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats_v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats_v2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['stats_v2']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['stats_v2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugStatsV2IndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugStatsV2IndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .stats_v2.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugStatsV2Index<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats_v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['stats_v2']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['stats_v2']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugStatsV2IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['stats_v2']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugStatsV2IndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTagsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/tags/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTagsIndexQueryOptions<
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
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTagsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTagsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTagsIndex<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTagsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTagsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTeamsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/teams/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTeamsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTeamsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTeamsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTeamsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTeamsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTeamsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugTeamsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/teams/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugTeamsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['teams']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['teams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugTeamsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugTeamsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['teams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['teams']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['teams']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugTeamsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['trace-items']['attributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/trace-items/attributes/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['trace-items']['attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['trace-items']['attributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['trace-items'].attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['attributes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['trace-items']['attributes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['trace-items']['attributes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/trace-items/metrics/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['trace-items'].metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['trace-items']['metrics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['trace-items']['metrics']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/trace-items/stats/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options: Parameters<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['trace-items'].stats.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTraceItemsStatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.organizations>['trace-items']['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTraceLogsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['trace-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/trace-logs/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTraceLogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['trace-logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceLogsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTraceLogsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['trace-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTraceLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['trace-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceLogsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['trace-logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTraceLogsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['trace-meta']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/trace-meta/{trace_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['trace-meta']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['trace-meta'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['trace-meta']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['trace-meta']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['trace']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/trace/{trace_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['trace']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .trace(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugTraceTraceIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['trace']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['trace']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugUserTeamsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id_or_slug}/user-teams/', params] as const
}

export function getOrganizationsOrganizationIdOrSlugUserTeamsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['user-teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['user-teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['user-teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['user-teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugUserTeamsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugUserTeamsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['user-teams'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugUserTeamsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['user-teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['user-teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['user-teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugUserTeamsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['user-teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugUserTeamsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugWorkflowsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/workflows/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugWorkflowsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugWorkflowsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugWorkflowsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugWorkflowsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugWorkflowsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['workflows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugWorkflowsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/workflows/', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['workflows']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['workflows']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).workflows.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugWorkflowsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['workflows']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['workflows']['put']>[1]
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
    const mutationDefaults = getPutOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationOptions<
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

export function getPostOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/workflows/', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['workflows']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['workflows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugWorkflowsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['workflows']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['workflows']['post']>[1]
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
    const mutationDefaults = getPostOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationKey() {
  return ['organizations', '/organizations/{organization_id_or_slug}/workflows/', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['workflows']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['workflows']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).workflows.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugWorkflowsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['workflows']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['workflows']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['workflows']['delete']>[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugWorkflowsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/workflows/{workflow_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .workflows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['workflows']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/workflows/{workflow_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .workflows(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['workflows']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/workflows/{workflow_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .workflows(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['workflows']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationKey() {
  return ['projects', '/projects/{organization_id_or_slug}/{project_id_or_slug}/', 'PUT'] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['put']>[1]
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
    const mutationDefaults = getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.projects>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['delete']>[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/code-mapping-prefixes/stack/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['code-mapping-prefixes'].stack.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['code-mapping-prefixes']['stack']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>>['code-mapping-prefixes']['stack']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .codeowners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).codeowners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['codeowners']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .codeowners(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .codeowners(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .codeowners(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['codeowners']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['codeowners']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['custom-inbound-filters'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['custom-inbound-filters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['custom-inbound-filters'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['custom-inbound-filters'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
              >['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['custom-inbound-filters'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['custom-inbound-filters']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).environments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['environments']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['environments']['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .environments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .environments(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['environments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['environments']>['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .events(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/attachments/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .events(params3)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['events']
                >['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/attachments/{attachment_id}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .events(params3)
        .attachments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.projects>>['events']
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['attachments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/source-map-debug/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['events']
        >['source-map-debug']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['events']
        >['source-map-debug']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['events']>['source-map-debug']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['events']
          >['source-map-debug']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .events(params3)
        ['source-map-debug'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['events']
        >['source-map-debug']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['events']
        >['source-map-debug']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['events']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['events']
                >['source-map-debug']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['events']
      >['source-map-debug']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/difs/assemble/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .files.difs.assemble.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['files']['difs']['assemble']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/dsyms/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .files.dsyms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['files']['dsyms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/preprodartifacts/assemble/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['files']['preprodartifacts']['assemble']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['files']['preprodartifacts']['assemble']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['files']['preprodartifacts']['assemble']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['files']['preprodartifacts']['assemble']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .files.preprodartifacts.assemble.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['files']['preprodartifacts']['assemble']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['files']['preprodartifacts']['assemble']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['files']['preprodartifacts']['assemble']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['files']['preprodartifacts']['assemble']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/{filter_id}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .filters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['filters']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['filters']>['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']['post']>[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .keys(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .keys(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .keys(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['keys']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/members/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .monitors(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .monitors(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .monitors(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .monitors(params3)
        .checkins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['monitors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['monitors']
                >['checkins']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['monitors']>['checkins']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .ownership.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['ownership']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).ownership.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>>['ownership']['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['ownership']['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-check-rules/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-check-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-check-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.projects>
    >['preprod']['size-analysis']['status-check-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['preprod']['size-analysis']['status-check-rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .preprod['size-analysis']['status-check-rules'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-check-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-check-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['preprod']['size-analysis']['status-check-rules']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.projects>
      >['preprod']['size-analysis']['status-check-rules']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-checks/skip/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-checks']['skip']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['preprod']['size-analysis']['status-checks']['skip']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-checks']['skip']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-checks']['skip']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .preprod['size-analysis']['status-checks'].skip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['size-analysis']['status-checks']['skip']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['preprod']['size-analysis']['status-checks']['skip']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['preprod']['size-analysis']['status-checks']['skip']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['preprod']['size-analysis']['status-checks']['skip']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-check-rules/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-check-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-check-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.projects>
    >['preprod']['snapshots']['status-check-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['preprod']['snapshots']['status-check-rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .preprod.snapshots['status-check-rules'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-check-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-check-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['preprod']['snapshots']['status-check-rules']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.projects>
      >['preprod']['snapshots']['status-check-rules']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-checks/skip/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-checks']['skip']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['preprod']['snapshots']['status-checks']['skip']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-checks']['skip']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-checks']['skip']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .preprod.snapshots['status-checks'].skip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprod']['snapshots']['status-checks']['skip']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['preprod']['snapshots']['status-checks']['skip']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['preprod']['snapshots']['status-checks']['skip']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['preprod']['snapshots']['status-checks']['skip']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.projects>
    >['preprodartifacts']['build-distribution']['latest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/build-distribution/latest/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprodartifacts']['build-distribution']['latest']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprodartifacts']['build-distribution']['latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.projects>
    >['preprodartifacts']['build-distribution']['latest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>
          >['preprodartifacts']['build-distribution']['latest']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .preprodartifacts['build-distribution'].latest.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprodartifacts']['build-distribution']['latest']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>
        >['preprodartifacts']['build-distribution']['latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['preprodartifacts']['build-distribution']['latest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.projects>
      >['preprodartifacts']['build-distribution']['latest']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/snapshots/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['preprodartifacts']['snapshots']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['preprodartifacts']['snapshots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['preprodartifacts']['snapshots']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['preprodartifacts']['snapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .preprodartifacts.snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['preprodartifacts']['snapshots']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>
                >['preprodartifacts']['snapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['preprodartifacts']['snapshots']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>
              >['preprodartifacts']['snapshots']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/profiling/profiles/{profile_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .profiling.profiles(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['profiling']['profiles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/commits/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases(params3)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['releases']
                >['commits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['commits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases(params3)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['releases']
                >['files']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases(params3)
        .files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['releases']
                >['files']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['releases']
              >['files']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['releases']
              >['files']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases(params3)
        .files(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases(params3)
        .files(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
              >['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases(params3)
        .files(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['releases']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']>['files']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/completion/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .releases.completion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>>['releases']['completion']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/clicks/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays(params3)
        .clicks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['replays']
                >['clicks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['clicks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>>['replays']
    >['recording-segments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']
        >['recording-segments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']
        >['recording-segments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>>['replays']
    >['recording-segments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['replays']
          >['recording-segments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays(params3)
        ['recording-segments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']
        >['recording-segments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']
        >['recording-segments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['replays']
                >['recording-segments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['replays']
      >['recording-segments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['recording-segments']
  >[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/{segment_id}/',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['replays']
          >['recording-segments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['replays']
          >['recording-segments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['recording-segments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['recording-segments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>>['replays']
            >['recording-segments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexQueryKey
    >
  >({
    queryKey:
      getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays(params3)
        ['recording-segments'](params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['replays']
          >['recording-segments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['replays']
          >['recording-segments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['recording-segments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.projects>>['replays']
                  >['recording-segments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['recording-segments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/viewed-by/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays(params3)
        ['viewed-by'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['replays']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['replays']
                >['viewed-by']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']>['viewed-by']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/',
    params,
    params2,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays.jobs.delete.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays.jobs.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
  >[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/{job_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexQueryKey
    >
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .replays.jobs.delete(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['replays']['jobs']['delete']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .repo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).repo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['repo']['post']>[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .seer.repos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).seer.repos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).seer.repos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['seer']['repos']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/stacktrace-link/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['stacktrace-link'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.projects>>['stacktrace-link']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/stats/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['symbol-sources'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['symbol-sources'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['symbol-sources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['symbol-sources'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['symbol-sources']['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .teams(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .teams(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['teams']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['teams']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['trace-items']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/trace-items/{item_id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['trace-items']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['trace-items'](params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['trace-items']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['trace-items']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['user-feedback'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        ['user-feedback'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['user-feedback']['post']
            >[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/users/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeerModelsIndexQueryKey() {
  return ['seer', '/seer/models/'] as const
}

export function getSeerModelsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.seer.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seer.models.get>>['error'], null>,
>(options?: Parameters<typeof client.seer.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.seer.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeerModelsIndexQueryKey>
  >({
    queryKey: getSeerModelsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.seer.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSeerModelsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.seer.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seer.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.seer.models.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeerModelsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seer.models.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeerModelsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSentryAppInstallationsUuidExternalIssueActionsIndexMutationKey() {
  return [
    'sentry-app-installations',
    '/sentry-app-installations/{uuid}/external-issue-actions/',
    'POST',
  ] as const
}

export function getPostSentryAppInstallationsUuidExternalIssueActionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sentry-app-installations']>['external-issue-actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sentry-app-installations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-issue-actions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['sentry-app-installations']>['external-issue-actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sentry-app-installations']>['external-issue-actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSentryAppInstallationsUuidExternalIssueActionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sentry-app-installations'](params)[
        'external-issue-actions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSentryAppInstallationsUuidExternalIssueActionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sentry-app-installations']>['external-issue-actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sentry-app-installations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['sentry-app-installations']
                >['external-issue-actions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['sentry-app-installations']
              >['external-issue-actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['sentry-app-installations']
              >['external-issue-actions']['post']
            >[1]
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
    const mutationDefaults =
      getPostSentryAppInstallationsUuidExternalIssueActionsIndexMutationOptions<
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

export function getSentryAppInstallationsUuidExternalRequestsIndexQueryKey(
  params: Parameters<(typeof client)['sentry-app-installations']>[0],
  options: Parameters<
    ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sentry-app-installations',
    '/sentry-app-installations/{uuid}/external-requests/',
    params,
    keyArgs,
  ] as const
}

export function getSentryAppInstallationsUuidExternalRequestsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sentry-app-installations']>[0],
  options: Parameters<
    ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSentryAppInstallationsUuidExternalRequestsIndexQueryKey>
  >({
    queryKey: getSentryAppInstallationsUuidExternalRequestsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sentry-app-installations'](params)[
        'external-requests'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSentryAppInstallationsUuidExternalRequestsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sentry-app-installations']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentryAppInstallationsUuidExternalRequestsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['sentry-app-installations']>['external-requests']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSentryAppInstallationsUuidExternalRequestsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSentryAppsSentryAppIdOrSlugIndexQueryKey(
  params: Parameters<(typeof client)['sentry-apps']>[0],
) {
  return ['sentry-apps', '/sentry-apps/{sentry_app_id_or_slug}/', params] as const
}

export function getSentryAppsSentryAppIdOrSlugIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sentry-apps']>[0],
  options?: Parameters<ReturnType<(typeof client)['sentry-apps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSentryAppsSentryAppIdOrSlugIndexQueryKey>
  >({
    queryKey: getSentryAppsSentryAppIdOrSlugIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sentry-apps'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSentryAppsSentryAppIdOrSlugIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sentry-apps']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentryAppsSentryAppIdOrSlugIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sentry-apps']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSentryAppsSentryAppIdOrSlugIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSentryAppsSentryAppIdOrSlugIndexMutationKey() {
  return ['sentry-apps', '/sentry-apps/{sentry_app_id_or_slug}/', 'PUT'] as const
}

export function getPutSentryAppsSentryAppIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sentry-apps']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sentry-apps']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sentry-apps']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSentryAppsSentryAppIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sentry-apps'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSentryAppsSentryAppIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sentry-apps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['sentry-apps']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sentry-apps']>['put']>[1]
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
    const mutationDefaults = getPutSentryAppsSentryAppIdOrSlugIndexMutationOptions<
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

export function getDeleteSentryAppsSentryAppIdOrSlugIndexMutationKey() {
  return ['sentry-apps', '/sentry-apps/{sentry_app_id_or_slug}/', 'DELETE'] as const
}

export function getDeleteSentryAppsSentryAppIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sentry-apps']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['sentry-apps']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['sentry-apps']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSentryAppsSentryAppIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sentry-apps'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSentryAppsSentryAppIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sentry-apps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sentry-apps']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['sentry-apps']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['sentry-apps']>['delete']>[1]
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
    const mutationDefaults = getDeleteSentryAppsSentryAppIdOrSlugIndexMutationOptions<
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

export function getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'teams',
    '/teams/{organization_id_or_slug}/{team_id_or_slug}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexQueryKey>
  >({
    queryKey: getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsOrganizationIdOrSlugTeamIdOrSlugIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationKey() {
  return ['teams', '/teams/{organization_id_or_slug}/{team_id_or_slug}/', 'PUT'] as const
}

export function getPutTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.teams>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTeamsOrganizationIdOrSlugTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.teams>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['put']>[1]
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
    const mutationDefaults = getPutTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationKey() {
  return ['teams', '/teams/{organization_id_or_slug}/{team_id_or_slug}/', 'DELETE'] as const
}

export function getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.teams>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.teams>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['delete']>[1]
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
    const mutationDefaults = getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndexMutationKey() {
  return [
    'teams',
    '/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/',
    'POST',
  ] as const
}

export function getPostTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)(params2)
        ['external-teams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.teams>>['external-teams']['post']
            >[1]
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
    const mutationDefaults =
      getPostTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationKey() {
  return [
    'teams',
    '/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/{external_team_id}/',
    'PUT',
  ] as const
}

export function getPutTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.teams>>['external-teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)(params2)
        ['external-teams'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.teams>>['external-teams']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['put']
            >[1]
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
    const mutationDefaults =
      getPutTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationKey() {
  return [
    'teams',
    '/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/{external_team_id}/',
    'DELETE',
  ] as const
}

export function getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.teams>>['external-teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)(params2)
        ['external-teams'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.teams>>['external-teams']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.teams>>['external-teams']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'teams',
    '/teams/{organization_id_or_slug}/{team_id_or_slug}/members/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexQueryKey>
  >({
    queryKey: getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'teams',
    '/teams/{organization_id_or_slug}/{team_id_or_slug}/projects/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexQueryKey>
  >({
    queryKey: getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)(params2)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexMutationKey() {
  return ['teams', '/teams/{organization_id_or_slug}/{team_id_or_slug}/projects/', 'POST'] as const
}

export function getPostTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params)(params2).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.teams>>['projects']['post']>[1]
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
    const mutationDefaults =
      getPostTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdIndexQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/', params] as const
}

export function getUsersUserIdIndexQueryOptions<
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
    ReturnType<typeof getUsersUserIdIndexQueryKey>
  >({
    queryKey: getUsersUserIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdIndex<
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
          ReturnType<typeof getUsersUserIdIndexQueryKey>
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
    return { ...getUsersUserIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/tags/{key}/values/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .tags(params3)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['tags']>['values']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/',
    'POST',
  ] as const
}

export function getPostProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']['post']>[1]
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
    const mutationDefaults =
      getPostProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
) {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .hooks(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .hooks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['put']
            >[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .hooks(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>['hooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.projects>>['hooks']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexQueryKey>
  >({
    queryKey: getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)
        .issues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
    'PUT',
  ] as const
}

export function getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).issues.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['put']>[1]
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
    const mutationDefaults =
      getPutProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationKey() {
  return [
    'projects',
    '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
    'DELETE',
  ] as const
}

export function getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)(params2).issues.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.projects>>['issues']['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>>['issues']['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/releases/{version}/commitfiles/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .releases(params2)
        .commitfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['releases']
                >['commitfiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['releases']>['commitfiles']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['sentry-app-installations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/sentry-app-installations/',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-app-installations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['sentry-app-installations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['sentry-app-installations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['sentry-app-installations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['sentry-app-installations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['sentry-app-installations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['sentry-app-installations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['sentry-app-installations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['sentry-app-installations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostSentryAppInstallationsUuidExternalIssuesIndexMutationKey() {
  return [
    'sentry-app-installations',
    '/sentry-app-installations/{uuid}/external-issues/',
    'POST',
  ] as const
}

export function getPostSentryAppInstallationsUuidExternalIssuesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sentry-app-installations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSentryAppInstallationsUuidExternalIssuesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sentry-app-installations'](params)[
        'external-issues'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSentryAppInstallationsUuidExternalIssuesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sentry-app-installations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sentry-app-installations']>['external-issues']['post']
            >[1]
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
    const mutationDefaults = getPostSentryAppInstallationsUuidExternalIssuesIndexMutationOptions<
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

export function getDeleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndexMutationKey() {
  return [
    'sentry-app-installations',
    '/sentry-app-installations/{uuid}/external-issues/{external_issue_id}/',
    'DELETE',
  ] as const
}

export function getDeleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sentry-app-installations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sentry-app-installations'](params)
        ['external-issues'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sentry-app-installations']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sentry-app-installations']>['external-issues']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/spike-protections/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['spike-protections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['spike-protections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['spike-protections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['spike-protections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['spike-protections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugSpikeProtectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['spike-protections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['spike-protections']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['spike-protections']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['spike-protections']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/spike-protections/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['spike-protections']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['spike-protections']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['spike-protections']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['spike-protections']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['spike-protections'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['spike-protections']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['spike-protections']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['spike-protections']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['spike-protections']['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexMutationOptions<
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

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).issues(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['issues']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['issues']>['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['issues']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/autofix/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .autofix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/autofix/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .autofix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['issues']>['autofix']['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/events/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['events']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/events/{event_id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .events(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['events']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['events']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['events']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/external-issues/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        ['external-issues'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['issues']
                >['external-issues']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/external-issues/{external_issue_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        ['external-issues'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['external-issues']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/hashes/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .hashes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['hashes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .integrations(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .integrations(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
              >['put']
            >[1]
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
    const mutationDefaults =
      getPutOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .integrations(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
              >['post']
            >[1]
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
    const mutationDefaults =
      getPostOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .integrations(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['issues']>['integrations']
              >['delete']
            >[1]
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
    const mutationDefaults =
      getDeleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/tags/{key}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .tags(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
    >['values']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/issues/{issue_id}/tags/{key}/values/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
    >['values']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
          >['values']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .issues(params2)
        .tags(params3)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['issues']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
                >['values']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['issues']>['tags']
      >['values']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['shared']['issues']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id_or_slug}/shared/issues/{share_id}/',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['shared']['issues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .shared.issues(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.organizations>['shared']['issues']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['shared']['issues']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
