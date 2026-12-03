import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAddonKey() {
  return ['addon'] as const
}

export function getHookEventsKey() {
  return ['hook_events'] as const
}

export function getRepositoriesKey() {
  return ['repositories'] as const
}

export function getSnippetsKey() {
  return ['snippets'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getPutAddonMutationKey() {
  return ['addon', '/addon', 'PUT'] as const
}

export function getPutAddonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addon.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.addon.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.addon.put>[0]
      options?: Parameters<typeof client.addon.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAddonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addon.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAddon<
  TError = Exclude<Awaited<ReturnType<typeof client.addon.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.addon.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.addon.put>[0]
          options?: Parameters<typeof client.addon.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAddonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAddonMutationKey() {
  return ['addon', '/addon', 'DELETE'] as const
}

export function getDeleteAddonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addon.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.addon.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.addon.delete>[0]
      options?: Parameters<typeof client.addon.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAddonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addon.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAddon<
  TError = Exclude<Awaited<ReturnType<typeof client.addon.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.addon.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.addon.delete>[0]
          options?: Parameters<typeof client.addon.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAddonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAddonAddonKeyClientKeyQueryKey(params: Parameters<typeof client.addon>[0]) {
  return ['addon', '/addon/{addon_key}/client-key', params] as const
}

export function getAddonAddonKeyClientKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addon>['client-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addon>['client-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addon>[0],
  options?: Parameters<ReturnType<typeof client.addon>['client-key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addon>['client-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddonAddonKeyClientKeyQueryKey>
  >({
    queryKey: getAddonAddonKeyClientKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addon(params)
        ['client-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAddonAddonKeyClientKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addon>['client-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addon>['client-key']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addon>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addon>['client-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddonAddonKeyClientKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addon>['client-key']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddonAddonKeyClientKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getHookEventsQueryKey() {
  return ['hook_events', '/hook_events'] as const
}

export function getHookEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hook_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hook_events.get>>['error'], null>,
>(options?: Parameters<typeof client.hook_events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hook_events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHookEventsQueryKey>
  >({
    queryKey: getHookEventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hook_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectHookEvents<
  TData = Extract<Awaited<ReturnType<typeof client.hook_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hook_events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hook_events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHookEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hook_events.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHookEventsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getHookEventsSubjectTypeQueryKey(params: Parameters<typeof client.hook_events>[0]) {
  return ['hook_events', '/hook_events/{subject_type}', params] as const
}

export function getHookEventsSubjectTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hook_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hook_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hook_events>[0],
  options?: Parameters<ReturnType<typeof client.hook_events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hook_events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHookEventsSubjectTypeQueryKey>
  >({
    queryKey: getHookEventsSubjectTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hook_events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectHookEventsSubjectType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hook_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hook_events>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hook_events>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hook_events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHookEventsSubjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hook_events>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHookEventsSubjectTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{workspace}', params, keyArgs] as const
}

export function getRepositoriesWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return ['repositories', '/repositories/{workspace}/{repo_slug}', params, params2] as const
}

export function getRepositoriesWorkspaceRepoSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}', 'PUT'] as const
}

export function getPutRepositoriesWorkspaceRepoSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRepositoriesWorkspaceRepoSlugMutationOptions<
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

export function getPostRepositoriesWorkspaceRepoSlugMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}', 'DELETE'] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRepositoriesWorkspaceRepoSlugMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugBranchRestrictionsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branch-restrictions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugBranchRestrictionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchRestrictionsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugBranchRestrictionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branch-restrictions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugBranchRestrictions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugBranchRestrictionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugBranchRestrictionsMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branch-restrictions',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugBranchRestrictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugBranchRestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branch-restrictions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugBranchRestrictions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugBranchRestrictionsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branch-restrictions/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branch-restrictions'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugBranchRestrictionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branch-restrictions/{id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branch-restrictions'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugBranchRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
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
    const mutationDefaults = getPutRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branch-restrictions/{id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branch-restrictions'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugBranchRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['branch-restrictions']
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
      getDeleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugBranchingModelQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branching-model',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugBranchingModelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchingModelQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugBranchingModelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branching-model'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugBranchingModel<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchingModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['branching-model']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugBranchingModelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugBranchingModelSettingsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branching-model/settings',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugBranchingModelSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchingModelSettingsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugBranchingModelSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branching-model'].settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugBranchingModelSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['branching-model']['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugBranchingModelSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugBranchingModelSettingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugBranchingModelSettingsMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/branching-model/settings',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugBranchingModelSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugBranchingModelSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['branching-model'].settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugBranchingModelSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['branching-model']['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['branching-model']['settings']['put']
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
      getPutRepositoriesWorkspaceRepoSlugBranchingModelSettingsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugCommitCommitQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/approve',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['approve']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['approve']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['approve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugCommitCommitApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['approve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['approve']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['approve']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/approve',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['approve']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['approve']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['approve']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['approve']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .approve.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugCommitCommitApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['approve']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['approve']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['approve']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['approve']['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitApproveMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugCommitCommitCommentsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/comments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['comments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitCommentsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitCommentsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitCommentsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitCommentsMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/comments',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['comments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugCommitCommitCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugCommitCommitComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['comments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['comments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['comments']['post']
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
      getPostRepositoriesWorkspaceRepoSlugCommitCommitCommentsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/comments/{comment_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .comments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/comments/{comment_id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .comments(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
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
      getPutRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/comments/{comment_id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .comments(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['comments']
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
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/properties/{app_key}/{property_name}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .properties(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['commit']
                  >['properties']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
        >
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/properties/{app_key}/{property_name}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .properties(params4)(params5)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['commit']
                  >['properties']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['commit']
                >['properties']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['commit']
                >['properties']
              >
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
      getPutRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4(), params5())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/properties/{app_key}/{property_name}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
            >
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .properties(params4)(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['properties']
    >
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['commit']
                  >['properties']
                >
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['commit']
                >['properties']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['commit']
                >['properties']
              >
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
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4(), params5())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['pullrequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/pullrequests',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['pullrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['pullrequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['pullrequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['pullrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .pullrequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitPullrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['pullrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['pullrequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['pullrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['commit']
      >['pullrequests']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitReportsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitReports<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['reports']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitReportsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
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
      getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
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
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}/annotations',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['annotations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
      >['annotations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}/annotations',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['annotations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['annotations']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['annotations']['post']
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
      getPostRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}/annotations/{annotationId}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
      >['annotations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['annotations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .annotations(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['commit']
                  >['reports']
                >['annotations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
        >['annotations']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}/annotations/{annotationId}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['annotations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .annotations(params5)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['commit']
                  >['reports']
                >['annotations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['annotations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['annotations']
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
      getPutRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4(), params5())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/reports/{reportId}/annotations/{annotationId}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
            >['annotations']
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .reports(params4)
        .annotations(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
          >['annotations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
    >['annotations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['commit']
                  >['reports']
                >['annotations']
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
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['annotations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['reports']
              >['annotations']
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
      getDeleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4(), params5())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitStatusesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitStatusesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitStatusesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitStatusesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitStatuses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['statuses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitStatusesQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses/build',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['statuses']['build']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['statuses']['build']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['statuses']['build']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .statuses.build.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuild<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['statuses']['build']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['statuses']['build']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['statuses']['build']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['statuses']['build']['post']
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
      getPostRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['build']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses/build/{key}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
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
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['build']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['build']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['statuses']['build']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .statuses.build(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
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
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['build']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['commit']
                >['statuses']['build']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['commit']
        >['statuses']['build']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commit/{commit}/statuses/build/{key}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['build']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['commit']
            >['statuses']['build']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commit(params3)
        .statuses.build(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['commit']
          >['statuses']['build']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commit']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commit']>['statuses']['build']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['commit']
                >['statuses']['build']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['statuses']['build']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['commit']
              >['statuses']['build']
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
      getPutRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugCommitsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/commits', params, params2] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugCommitsMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/commits', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugCommitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).commits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['commits']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['commits']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugCommitsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugCommitsRevisionQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commits/{revision}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugCommitsRevisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitsRevisionQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugCommitsRevisionQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commits(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugCommitsRevision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugCommitsRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugCommitsRevisionQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugCommitsRevisionMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/commits/{revision}',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugCommitsRevisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugCommitsRevisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .commits(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugCommitsRevision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['commits']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['commits']>['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugCommitsRevisionMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugDefaultReviewersQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/default-reviewers',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDefaultReviewersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDefaultReviewersQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDefaultReviewersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['default-reviewers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDefaultReviewers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDefaultReviewersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDefaultReviewersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/default-reviewers/{target_username}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['default-reviewers'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/default-reviewers/{target_username}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['default-reviewers'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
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
      getPutRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/default-reviewers/{target_username}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['default-reviewers'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['default-reviewers']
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
      getDeleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugDeployKeysQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deploy-keys',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDeployKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeployKeysQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDeployKeysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['deploy-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDeployKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeployKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDeployKeysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugDeployKeysMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/deploy-keys', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugDeployKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugDeployKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['deploy-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugDeployKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugDeployKeysMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deploy-keys/{key_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['deploy-keys'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDeployKeysKeyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deploy-keys/{key_id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['deploy-keys'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugDeployKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['put']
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
    const mutationDefaults = getPutRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deploy-keys/{key_id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['deploy-keys'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugDeployKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deploy-keys']>['delete']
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
    const mutationDefaults = getDeleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugDeploymentsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deployments',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeploymentsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDeploymentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['deployments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDeploymentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deployments']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deployments/{deployment_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .deployments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['deployments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['deployments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deployments_config/environments/{environment_uuid}/variables',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
    >['variables']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .deployments_config.environments(params3)
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['deployments_config']['environments']
              >['variables']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
      >['variables']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deployments_config/environments/{environment_uuid}/variables',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .deployments_config.environments(params3)
        .variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
        >['variables']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['deployments_config']['environments']
              >['variables']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['deployments_config']['environments']
            >['variables']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['deployments_config']['environments']
            >['variables']['post']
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
      getPostRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesMutationOptions<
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

export function getPutRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deployments_config/environments/{environment_uuid}/variables/{variable_uuid}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
    >['variables']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['deployments_config']['environments']
            >['variables']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .deployments_config.environments(params3)
        .variables(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
    >['variables']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.repositories>
                  >['deployments_config']['environments']
                >['variables']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['deployments_config']['environments']
              >['variables']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['deployments_config']['environments']
              >['variables']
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
      getPutRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/deployments_config/environments/{environment_uuid}/variables/{variable_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
    >['variables']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['deployments_config']['environments']
            >['variables']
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
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .deployments_config.environments(params3)
        .variables(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
          >['variables']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['deployments_config']['environments']
    >['variables']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.repositories>
                  >['deployments_config']['environments']
                >['variables']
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
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['deployments_config']['environments']
              >['variables']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['deployments_config']['environments']
              >['variables']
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
      getDeleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugDiffSpecQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['diff']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/diff/{spec}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDiffSpecQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['diff']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDiffSpecQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDiffSpecQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .diff(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDiffSpec<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['diff']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDiffSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diff']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDiffSpecQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugDiffstatSpecQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/diffstat/{spec}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDiffstatSpecQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDiffstatSpecQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDiffstatSpecQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .diffstat(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDiffstatSpec<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDiffstatSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['diffstat']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDiffstatSpecQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugDownloadsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/downloads',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDownloadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDownloadsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDownloadsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .downloads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDownloads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDownloadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDownloadsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugDownloadsMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/downloads', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugDownloadsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugDownloads<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['downloads']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugDownloadsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugDownloadsFilenameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/downloads/{filename}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugDownloadsFilenameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugDownloadsFilenameQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugDownloadsFilenameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .downloads(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugDownloadsFilename<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugDownloadsFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugDownloadsFilenameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugDownloadsFilenameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/downloads/{filename}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugDownloadsFilenameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugDownloadsFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .downloads(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugDownloadsFilename<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['downloads']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['downloads']>['delete']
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
    const mutationDefaults = getDeleteRepositoriesWorkspaceRepoSlugDownloadsFilenameMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/effective-branching-model',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['effective-branching-model'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugEffectiveBranchingModel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['effective-branching-model']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/effective-default-reviewers',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['effective-default-reviewers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['effective-default-reviewers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['effective-default-reviewers']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugEnvironmentsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/environments',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['environments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugEnvironmentsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugEnvironmentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['environments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugEnvironmentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugEnvironmentsMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/environments', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['environments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['environments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['environments']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['environments']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugEnvironmentsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/environments/{environment_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .environments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/environments/{environment_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .environments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['environments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['environments']>['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidMutationOptions<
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

export function getPostRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/environments/{environment_uuid}/changes',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['environments']
        >['changes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['environments']
          >['changes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['environments']
        >['changes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['environments']
        >['changes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .environments(params3)
        .changes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['environments']
        >['changes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['environments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['environments']
              >['changes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['environments']
            >['changes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['environments']
            >['changes']['post']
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
      getPostRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugFileConflictsSpecQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/file-conflicts/{spec}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugFileConflictsSpecQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugFileConflictsSpecQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugFileConflictsSpecQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['file-conflicts'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugFileConflictsSpec<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugFileConflictsSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['file-conflicts']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugFileConflictsSpecQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/filehistory/{commit}/{path}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .filehistory(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugFilehistoryCommitPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['filehistory']>
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugForksQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/forks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugForksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugForksQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugForksQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugForks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugForksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['forks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugForksQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugForksMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/forks', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugForksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugForksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).forks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugForks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['forks']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['forks']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugForksMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugHooksQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/hooks', params, params2] as const
}

export function getRepositoriesWorkspaceRepoSlugHooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugHooksQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugHooksQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugHooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugHooksQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugHooksMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/hooks', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugHooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugHooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['hooks']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugHooksMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugHooksUidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/hooks/{uid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugHooksUidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugHooksUidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugHooksUidQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .hooks(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugHooksUid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugHooksUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugHooksUidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugHooksUidMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/hooks/{uid}', 'PUT'] as const
}

export function getPutRepositoriesWorkspaceRepoSlugHooksUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugHooksUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .hooks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugHooksUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['put']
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
    const mutationDefaults = getPutRepositoriesWorkspaceRepoSlugHooksUidMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugHooksUidMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/hooks/{uid}', 'DELETE'] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugHooksUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugHooksUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .hooks(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugHooksUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['hooks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['hooks']>['delete']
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
    const mutationDefaults = getDeleteRepositoriesWorkspaceRepoSlugHooksUidMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugMergeBaseRevspecQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/merge-base/{revspec}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugMergeBaseRevspecQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeBaseRevspecQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugMergeBaseRevspecQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['merge-base'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugMergeBaseRevspec<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeBaseRevspecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-base']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugMergeBaseRevspecQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/merge-queues',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeQueuesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugMergeQueuesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['merge-queues'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugMergeQueues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['merge-queues']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugMergeQueuesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/merge-queues/{merge_queue_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['merge-queues'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/merge-queues/{merge_queue_uuid}/queue',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
        >['queue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
        >['queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
          >['queue']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['merge-queues'](params3)
        .queue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
        >['queue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
        >['queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
              >['queue']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/merge-queues/{merge_queue_uuid}/queue/{pullrequest_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['merge-queues'](params3)
        .queue(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
                >['queue']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/merge-queues/{merge_queue_uuid}/queue/{pullrequest_id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['merge-queues'](params3)
        .queue(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['merge-queues']>['queue']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
                >['queue']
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
                ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
              >['queue']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['merge-queues']
              >['queue']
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
      getDeleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugOverrideSettingsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/override-settings',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugOverrideSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugOverrideSettingsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugOverrideSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['override-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugOverrideSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugOverrideSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['override-settings']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugOverrideSettingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugOverrideSettingsMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/override-settings', 'PUT'] as const
}

export function getPutRepositoriesWorkspaceRepoSlugOverrideSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugOverrideSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['override-settings'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugOverrideSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['override-settings']['put']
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
    const mutationDefaults = getPutRepositoriesWorkspaceRepoSlugOverrideSettingsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPatchSpecQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['patch']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/patch/{spec}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPatchSpecQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['patch']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPatchSpecQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPatchSpecQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .patch(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPatchSpec<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['patch']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPatchSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['patch']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPatchSpecQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/groups',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPermissionsConfigGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['permissions-config']['groups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/groups/{group_slug}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].groups(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/groups/{group_slug}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].groups(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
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
      getPutRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/groups/{group_slug}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].groups(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['groups']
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
      getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/users',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPermissionsConfigUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['permissions-config']['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/users/{selected_user_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].users(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/users/{selected_user_id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].users(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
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
      getPutRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/permissions-config/users/{selected_user_id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['permissions-config'].users(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['permissions-config']['users']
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
      getDeleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/pipelines', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPipelines<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugPipelinesMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/caches',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].caches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigCaches<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines-config']['caches']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/caches',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].caches.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCaches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines-config']['caches']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines-config']['caches']['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines-config']['caches']['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/caches/{cache_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].caches(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/caches/{cache_uuid}/content-uri',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['content-uri']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['content-uri']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
    >['content-uri']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
          >['content-uri']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].caches(params3)
        ['content-uri'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUri<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['content-uri']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
        >['content-uri']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
              >['content-uri']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['caches']
      >['content-uri']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/runners',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].runners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigRunners<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines-config']['runners']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/runners',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].runners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPipelinesConfigRunners<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines-config']['runners']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines-config']['runners']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines-config']['runners']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/runners/{runner_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].runners(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/runners/{runner_uuid}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].runners(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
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
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines-config/runners/{runner_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        ['pipelines-config'].runners(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines-config']['runners']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines']
          >['steps']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidSteps<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines']
              >['steps']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/log',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['log']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['log']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['log']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['log']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps(params4)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLog<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['log']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['log']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
              >['log']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
      >['log']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['logs']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/logs/{log_uuid}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['logs']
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['logs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
      >['logs']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
            >['logs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps(params4)
        .logs(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['logs']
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
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['logs']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['pipelines']
                  >['steps']
                >['logs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['logs']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/test_reports',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['test_reports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['test_reports']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps(params4)
        .test_reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReports<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
              >['test_reports']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
      >['test_reports']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/test_reports/test_cases',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['test_cases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['test_cases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['test_reports']['test_cases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['test_reports']['test_cases']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps(params4)
        .test_reports.test_cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['test_cases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['test_cases']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
              >['test_reports']['test_cases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
      >['test_reports']['test_cases']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['test_reports']['test_cases']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/steps/{step_uuid}/test_reports/test_cases/{test_case_uuid}/test_case_reasons',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['test_reports']['test_cases']
        >['test_case_reasons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['test_reports']['test_cases']
        >['test_case_reasons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['test_reports']['test_cases']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
      >['test_reports']['test_cases']
    >['test_case_reasons']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
            >['test_reports']['test_cases']
          >['test_case_reasons']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .steps(params4)
        .test_reports.test_cases(params5)
        .test_case_reasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasons<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['test_reports']['test_cases']
        >['test_case_reasons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
          >['test_reports']['test_cases']
        >['test_case_reasons']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
    >['test_reports']['test_cases']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['pipelines']
                  >['steps']
                >['test_reports']['test_cases']
              >['test_case_reasons']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>['steps']
        >['test_reports']['test_cases']
      >['test_case_reasons']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines/{pipeline_uuid}/stopPipeline',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines']
        >['stopPipeline']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines']
          >['stopPipeline']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines']
        >['stopPipeline']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines']
        >['stopPipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines(params3)
        .stopPipeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipeline<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines']
        >['stopPipeline']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pipelines']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines']
              >['stopPipeline']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines']
            >['stopPipeline']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines']
            >['stopPipeline']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfig<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/pipelines_config', 'PUT'] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPipelinesConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['put']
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
    const mutationDefaults = getPutRepositoriesWorkspaceRepoSlugPipelinesConfigMutationOptions<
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

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/build_number',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['build_number']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['build_number']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['build_number']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['build_number']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.build_number.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['build_number']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['build_number']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['build_number']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['build_number']['put']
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
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/schedules',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['schedules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/schedules',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['schedules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['schedules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['schedules']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['schedules']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/schedules/{schedule_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.schedules(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/schedules/{schedule_uuid}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.schedules(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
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
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/schedules/{schedule_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.schedules(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/schedules/{schedule_uuid}/executions',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
    >['executions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
          >['executions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.schedules(params3)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
              >['executions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['schedules']
      >['executions']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/key_pair',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['key_pair']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['key_pair']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.key_pair.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['key_pair']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>
      >['pipelines_config']['ssh']['key_pair']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/key_pair',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['key_pair']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.key_pair.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['key_pair']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['key_pair']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['key_pair']['put']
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
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/key_pair',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['key_pair']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.key_pair.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['key_pair']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['key_pair']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['key_pair']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['key_pair']['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/known_hosts',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.repositories>
    >['pipelines_config']['ssh']['known_hosts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.known_hosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['known_hosts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>
      >['pipelines_config']['ssh']['known_hosts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/known_hosts',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.known_hosts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>
        >['pipelines_config']['ssh']['known_hosts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['known_hosts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['known_hosts']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['known_hosts']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/known_hosts/{known_host_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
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
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['known_hosts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.known_hosts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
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
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['pipelines_config']['ssh']['known_hosts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/known_hosts/{known_host_uuid}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['known_hosts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.known_hosts(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['pipelines_config']['ssh']['known_hosts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['known_hosts']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['known_hosts']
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
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/ssh/known_hosts/{known_host_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['ssh']['known_hosts']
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
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.ssh.known_hosts(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['ssh']['known_hosts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['ssh']['known_hosts']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>
                >['pipelines_config']['ssh']['known_hosts']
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
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['known_hosts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['ssh']['known_hosts']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/variables',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigVariables<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['variables']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/variables',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>
          >['pipelines_config']['variables']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPipelinesConfigVariables<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>
              >['pipelines_config']['variables']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['variables']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>
            >['pipelines_config']['variables']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/variables/{variable_uuid}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.variables(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/variables/{variable_uuid}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.variables(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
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
      getPutRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pipelines_config/variables/{variable_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pipelines_config.variables(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pipelines_config']['variables']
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
      getDeleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/properties/{app_key}/{property_name}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .properties(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/properties/{app_key}/{property_name}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .properties(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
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
      getPutRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/properties/{app_key}/{property_name}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .properties(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['properties']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['properties']>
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
      getDeleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/pullrequests', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPullrequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugPullrequestsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsActivityQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/activity',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsActivityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsActivityQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsActivityQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests.activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsActivity<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']['activity']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsActivityQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['put']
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
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/activity',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['activity']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['activity']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['activity']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['activity']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivity<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['activity']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['activity']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['activity']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['activity']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/approve',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['approve']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['approve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['approve']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['approve']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/approve',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['approve']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .approve.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['approve']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['approve']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['approve']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['approve']['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['comments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['comments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['comments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['comments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['comments']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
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
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['comments']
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
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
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
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}/resolve',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']
          >['resolve']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments(params4)
        .resolve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolve<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['comments']
              >['resolve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
            >['resolve']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
            >['resolve']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/comments/{comment_id}/resolve',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['comments']
          >['resolve']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .comments(params4)
        .resolve.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolve<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
        >['resolve']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['comments']
              >['resolve']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
            >['resolve']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['comments']
            >['resolve']['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/commits',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['commits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['commits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['commits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['commits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['commits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['commits']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['commits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['commits']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/conflicts',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['conflicts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['conflicts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['conflicts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['conflicts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .conflicts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflicts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['conflicts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['conflicts']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['conflicts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['conflicts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/decline',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['decline']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['decline']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['decline']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['decline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['decline']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['decline']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['decline']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['decline']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/diff',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diff']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diff']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['diff']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['diff']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiff<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diff']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diff']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['diff']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['diff']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/diffstat',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diffstat']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diffstat']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['diffstat']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['diffstat']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .diffstat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstat<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diffstat']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['diffstat']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['diffstat']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['diffstat']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/merge',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['merge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['merge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['merge']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['merge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMerge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['merge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['merge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['merge']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['merge']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['merge']['task-status']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/merge/task-status/{task_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['merge']['task-status']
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
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['merge']['task-status']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['merge']['task-status']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['merge']['task-status']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['merge']['task-status']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .merge['task-status'](params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['merge']['task-status']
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
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['merge']['task-status']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['merge']['task-status']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['merge']['task-status']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['merge']['task-status']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['mergeability']['checks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/mergeability/checks',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['mergeability']['checks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['mergeability']['checks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['mergeability']['checks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['mergeability']['checks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksQueryKey
    >
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .mergeability.checks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['mergeability']['checks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['mergeability']['checks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['mergeability']['checks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['mergeability']['checks']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/patch',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['patch']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['patch']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['patch']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['patch']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .patch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatch<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['patch']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['patch']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['patch']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['patch']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/request-changes',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['request-changes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        ['request-changes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['request-changes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['request-changes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['request-changes']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationOptions<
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

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/request-changes',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['request-changes']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        ['request-changes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['request-changes']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['request-changes']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['request-changes']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['request-changes']['delete']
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
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['statuses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/statuses',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
    >['statuses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatuses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['statuses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
      >['statuses']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['tasks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['tasks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks',
    'POST',
  ] as const
}

export function getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['tasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
        >['tasks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['tasks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['tasks']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['tasks']['post']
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
      getPostRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks/{task_id}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .tasks(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['tasks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks/{task_id}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .tasks(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['tasks']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['tasks']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['tasks']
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
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pull_request_id}/tasks/{task_id}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .tasks(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['tasks']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['tasks']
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
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['tasks']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['tasks']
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
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pullrequest_id}/properties/{app_key}/{property_name}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['properties']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameQueryKey
    >
  >({
    queryKey:
      getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .properties(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                  >['properties']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
          >['properties']
        >
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  })
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pullrequest_id}/properties/{app_key}/{property_name}',
    'PUT',
  ] as const
}

export function getPutRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['properties']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .properties(params4)(params5)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                  >['properties']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['properties']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['properties']
              >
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
      getPutRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4(), params5())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/pullrequests/{pullrequest_id}/properties/{app_key}/{property_name}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
              >['properties']
            >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .pullrequests(params3)
        .properties(params4)(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
            >['properties']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['pullrequests']>['properties']
    >
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                  >['properties']
                >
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['properties']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>>['pullrequests']
                >['properties']
              >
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
      getDeleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4(), params5())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugRefsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugRefsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugRefsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugRefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugRefsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugRefsBranchesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs/branches',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugRefsBranchesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsBranchesQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugRefsBranchesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugRefsBranches<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugRefsBranchesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugRefsBranchesMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/refs/branches', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugRefsBranchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugRefsBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.branches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugRefsBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugRefsBranchesMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugRefsBranchesNameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs/branches/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugRefsBranchesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsBranchesNameQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugRefsBranchesNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.branches(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugRefsBranchesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsBranchesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugRefsBranchesNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugRefsBranchesNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs/branches/{name}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugRefsBranchesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugRefsBranchesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.branches(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugRefsBranchesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>>['refs']['branches']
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
    const mutationDefaults = getDeleteRepositoriesWorkspaceRepoSlugRefsBranchesNameMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugRefsTagsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs/tags',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugRefsTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsTagsQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugRefsTagsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugRefsTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugRefsTagsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugRefsTagsMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/refs/tags', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugRefsTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugRefsTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugRefsTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']['post']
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
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugRefsTagsMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugRefsTagsNameQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs/tags/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugRefsTagsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsTagsNameQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugRefsTagsNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.tags(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugRefsTagsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugRefsTagsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugRefsTagsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteRepositoriesWorkspaceRepoSlugRefsTagsNameMutationKey() {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/refs/tags/{name}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesWorkspaceRepoSlugRefsTagsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesWorkspaceRepoSlugRefsTagsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .refs.tags(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteRepositoriesWorkspaceRepoSlugRefsTagsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['refs']['tags']>['delete']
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
    const mutationDefaults = getDeleteRepositoriesWorkspaceRepoSlugRefsTagsNameMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugSrcQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/src',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugSrcQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugSrcQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugSrcQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .src.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugSrc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugSrcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugSrcQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRepositoriesWorkspaceRepoSlugSrcMutationKey() {
  return ['repositories', '/repositories/{workspace}/{repo_slug}/src', 'POST'] as const
}

export function getPostRepositoriesWorkspaceRepoSlugSrcMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesWorkspaceRepoSlugSrcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params)(params2).src.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRepositoriesWorkspaceRepoSlugSrc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRepositoriesWorkspaceRepoSlugSrcMutationOptions<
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

export function getRepositoriesWorkspaceRepoSlugSrcCommitPathQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/src/{commit}/{path}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugSrcCommitPathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugSrcCommitPathQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugSrcCommitPathQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .src(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugSrcCommitPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.repositories>>['src']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugSrcCommitPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['src']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugSrcCommitPathQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getRepositoriesWorkspaceRepoSlugWatchersQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
) {
  return [
    'repositories',
    '/repositories/{workspace}/{repo_slug}/watchers',
    params,
    params2,
  ] as const
}

export function getRepositoriesWorkspaceRepoSlugWatchersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesWorkspaceRepoSlugWatchersQueryKey>
  >({
    queryKey: getRepositoriesWorkspaceRepoSlugWatchersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)(params2)
        .watchers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRepositoriesWorkspaceRepoSlugWatchers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.repositories>[0],
  params2: () => Parameters<ReturnType<typeof client.repositories>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesWorkspaceRepoSlugWatchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>>['watchers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRepositoriesWorkspaceRepoSlugWatchersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostSnippetsMutationKey() {
  return ['snippets', '/snippets', 'POST'] as const
}

export function getPostSnippetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.snippets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.snippets.post>[0]
      options?: Parameters<typeof client.snippets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnippetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.snippets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.snippets.post>[0]
          options?: Parameters<typeof client.snippets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSnippetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSnippetsWorkspaceQueryKey(
  params: Parameters<typeof client.snippets>[0],
  options?: Parameters<ReturnType<typeof client.snippets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snippets', '/snippets/{workspace}', params, keyArgs] as const
}

export function getSnippetsWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snippets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snippets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snippets>[0],
  options?: Parameters<ReturnType<typeof client.snippets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snippets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceQueryKey>
  >({
    queryKey: getSnippetsWorkspaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snippets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snippets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.snippets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snippets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snippets>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSnippetsWorkspaceQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostSnippetsWorkspaceMutationKey() {
  return ['snippets', '/snippets/{workspace}', 'POST'] as const
}

export function getPostSnippetsWorkspaceMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snippets>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.snippets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snippets>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.snippets>['post']>[0]
      options?: Parameters<ReturnType<typeof client.snippets>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnippetsWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSnippetsWorkspace<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snippets>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snippets>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.snippets>['post']>[0]
          options?: Parameters<ReturnType<typeof client.snippets>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSnippetsWorkspaceMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return ['snippets', '/snippets/{workspace}/{encoded_id}', params, params2] as const
}

export function getSnippetsWorkspaceEncodedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutSnippetsWorkspaceEncodedIdMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}', 'PUT'] as const
}

export function getPutSnippetsWorkspaceEncodedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSnippetsWorkspaceEncodedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSnippetsWorkspaceEncodedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSnippetsWorkspaceEncodedIdMutationOptions<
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

export function getDeleteSnippetsWorkspaceEncodedIdMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}', 'DELETE'] as const
}

export function getDeleteSnippetsWorkspaceEncodedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnippetsWorkspaceEncodedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSnippetsWorkspaceEncodedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSnippetsWorkspaceEncodedIdMutationOptions<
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

export function getSnippetsWorkspaceEncodedIdCommentsQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/comments', params, params2] as const
}

export function getSnippetsWorkspaceEncodedIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdCommentsQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdCommentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdCommentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostSnippetsWorkspaceEncodedIdCommentsMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/comments', 'POST'] as const
}

export function getPostSnippetsWorkspaceEncodedIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnippetsWorkspaceEncodedIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSnippetsWorkspaceEncodedIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.snippets>>['comments']['post']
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
    const mutationDefaults = getPostSnippetsWorkspaceEncodedIdCommentsMutationOptions<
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

export function getSnippetsWorkspaceEncodedIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
) {
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/comments/{comment_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdCommentsCommentIdQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdCommentsCommentIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .comments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdCommentsCommentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutSnippetsWorkspaceEncodedIdCommentsCommentIdMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/comments/{comment_id}', 'PUT'] as const
}

export function getPutSnippetsWorkspaceEncodedIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSnippetsWorkspaceEncodedIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .comments(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSnippetsWorkspaceEncodedIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['put']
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
    const mutationDefaults = getPutSnippetsWorkspaceEncodedIdCommentsCommentIdMutationOptions<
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

export function getDeleteSnippetsWorkspaceEncodedIdCommentsCommentIdMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteSnippetsWorkspaceEncodedIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnippetsWorkspaceEncodedIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .comments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSnippetsWorkspaceEncodedIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.snippets>>['comments']>['delete']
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
    const mutationDefaults = getDeleteSnippetsWorkspaceEncodedIdCommentsCommentIdMutationOptions<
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

export function getSnippetsWorkspaceEncodedIdCommitsQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/commits', params, params2] as const
}

export function getSnippetsWorkspaceEncodedIdCommitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdCommitsQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdCommitsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdCommits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdCommitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['commits']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdCommitsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdCommitsRevisionQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['commits']>[0],
) {
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/commits/{revision}',
    params,
    params2,
    params3,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdCommitsRevisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['commits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdCommitsRevisionQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdCommitsRevisionQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .commits(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdCommitsRevision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>['commits']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdCommitsRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>['commits']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdCommitsRevisionQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdFilesPathQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['files']>[0],
) {
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/files/{path}',
    params,
    params2,
    params3,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdFilesPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdFilesPathQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdFilesPathQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .files(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdFilesPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>['files']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdFilesPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>['files']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdFilesPathQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdWatchQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/watch', params, params2] as const
}

export function getSnippetsWorkspaceEncodedIdWatchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdWatchQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdWatchQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .watch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdWatch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdWatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdWatchQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutSnippetsWorkspaceEncodedIdWatchMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/watch', 'PUT'] as const
}

export function getPutSnippetsWorkspaceEncodedIdWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSnippetsWorkspaceEncodedIdWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2).watch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSnippetsWorkspaceEncodedIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSnippetsWorkspaceEncodedIdWatchMutationOptions<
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

export function getDeleteSnippetsWorkspaceEncodedIdWatchMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/watch', 'DELETE'] as const
}

export function getDeleteSnippetsWorkspaceEncodedIdWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnippetsWorkspaceEncodedIdWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2).watch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSnippetsWorkspaceEncodedIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watch']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSnippetsWorkspaceEncodedIdWatchMutationOptions<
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

export function getSnippetsWorkspaceEncodedIdWatchersQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
) {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/watchers', params, params2] as const
}

export function getSnippetsWorkspaceEncodedIdWatchersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdWatchersQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdWatchersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)
        .watchers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdWatchers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdWatchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snippets>>['watchers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdWatchersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdNodeIdQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
) {
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/{node_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdNodeIdQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdNodeIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdNodeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutSnippetsWorkspaceEncodedIdNodeIdMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/{node_id}', 'PUT'] as const
}

export function getPutSnippetsWorkspaceEncodedIdNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSnippetsWorkspaceEncodedIdNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2)(params3).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSnippetsWorkspaceEncodedIdNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSnippetsWorkspaceEncodedIdNodeIdMutationOptions<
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

export function getDeleteSnippetsWorkspaceEncodedIdNodeIdMutationKey() {
  return ['snippets', '/snippets/{workspace}/{encoded_id}/{node_id}', 'DELETE'] as const
}

export function getDeleteSnippetsWorkspaceEncodedIdNodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnippetsWorkspaceEncodedIdNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snippets(params)(params2)(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSnippetsWorkspaceEncodedIdNodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['delete']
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
    const mutationDefaults = getDeleteSnippetsWorkspaceEncodedIdNodeIdMutationOptions<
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

export function getSnippetsWorkspaceEncodedIdNodeIdFilesPathQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>[0],
) {
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/{node_id}/files/{path}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdNodeIdFilesPathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdNodeIdFilesPathQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdNodeIdFilesPathQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)(params3)
        .files(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdNodeIdFilesPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdNodeIdFilesPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['files']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdNodeIdFilesPathQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdRevisionDiffQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/{revision}/diff',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdRevisionDiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdRevisionDiffQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdRevisionDiffQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)(params3)
        .diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdRevisionDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdRevisionDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['diff']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdRevisionDiffQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSnippetsWorkspaceEncodedIdRevisionPatchQueryKey(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
) {
  return [
    'snippets',
    '/snippets/{workspace}/{encoded_id}/{revision}/patch',
    params,
    params2,
    params3,
  ] as const
}

export function getSnippetsWorkspaceEncodedIdRevisionPatchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.snippets>[0],
  params2: Parameters<ReturnType<typeof client.snippets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnippetsWorkspaceEncodedIdRevisionPatchQueryKey>
  >({
    queryKey: getSnippetsWorkspaceEncodedIdRevisionPatchQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snippets(params)(params2)(params3)
        .patch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnippetsWorkspaceEncodedIdRevisionPatch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.snippets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.snippets>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnippetsWorkspaceEncodedIdRevisionPatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.snippets>>>['patch']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnippetsWorkspaceEncodedIdRevisionPatchQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTeamsUsernamePipelinesConfigVariablesQueryKey(
  params: Parameters<typeof client.teams>[0],
) {
  return ['teams', '/teams/{username}/pipelines_config/variables', params] as const
}

export function getTeamsUsernamePipelinesConfigVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsUsernamePipelinesConfigVariablesQueryKey>
  >({
    queryKey: getTeamsUsernamePipelinesConfigVariablesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .pipelines_config.variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsUsernamePipelinesConfigVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsUsernamePipelinesConfigVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsUsernamePipelinesConfigVariablesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostTeamsUsernamePipelinesConfigVariablesMutationKey() {
  return ['teams', '/teams/{username}/pipelines_config/variables', 'POST'] as const
}

export function getPostTeamsUsernamePipelinesConfigVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.teams>['pipelines_config']['variables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsUsernamePipelinesConfigVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)
        .pipelines_config.variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTeamsUsernamePipelinesConfigVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.teams>['pipelines_config']['variables']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.teams>['pipelines_config']['variables']['post']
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
    const mutationDefaults = getPostTeamsUsernamePipelinesConfigVariablesMutationOptions<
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

export function getTeamsUsernamePipelinesConfigVariablesVariableUuidQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
) {
  return [
    'teams',
    '/teams/{username}/pipelines_config/variables/{variable_uuid}',
    params,
    params2,
  ] as const
}

export function getTeamsUsernamePipelinesConfigVariablesVariableUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsUsernamePipelinesConfigVariablesVariableUuidQueryKey>
  >({
    queryKey: getTeamsUsernamePipelinesConfigVariablesVariableUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .pipelines_config.variables(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsUsernamePipelinesConfigVariablesVariableUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsUsernamePipelinesConfigVariablesVariableUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsUsernamePipelinesConfigVariablesVariableUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutTeamsUsernamePipelinesConfigVariablesVariableUuidMutationKey() {
  return ['teams', '/teams/{username}/pipelines_config/variables/{variable_uuid}', 'PUT'] as const
}

export function getPutTeamsUsernamePipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsUsernamePipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)
        .pipelines_config.variables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutTeamsUsernamePipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['put']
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
    const mutationDefaults = getPutTeamsUsernamePipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getDeleteTeamsUsernamePipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'teams',
    '/teams/{username}/pipelines_config/variables/{variable_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteTeamsUsernamePipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsUsernamePipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)
        .pipelines_config.variables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTeamsUsernamePipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.teams>['pipelines_config']['variables']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['pipelines_config']['variables']>['delete']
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
      getDeleteTeamsUsernamePipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUserEmailsQueryKey() {
  return ['user', '/user/emails'] as const
}

export function getUserEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.user.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserEmailsQueryKey>
  >({
    queryKey: getUserEmailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUserEmails<
  TData = Extract<Awaited<ReturnType<typeof client.user.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.emails.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.emails.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserEmailsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUserEmailsEmailQueryKey(params: Parameters<typeof client.user.emails>[0]) {
  return ['user', '/user/emails/{email}', params] as const
}

export function getUserEmailsEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.emails>[0],
  options?: Parameters<ReturnType<typeof client.user.emails>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.emails>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserEmailsEmailQueryKey>
  >({
    queryKey: getUserEmailsEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUserEmailsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.emails>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user.emails>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserEmailsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.emails>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserEmailsEmailQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getUserWorkspacesQueryKey(
  options?: Parameters<typeof client.user.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/workspaces', keyArgs] as const
}

export function getUserWorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.user.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserWorkspacesQueryKey>
  >({
    queryKey: getUserWorkspacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUserWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.user.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.workspaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.workspaces.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserWorkspacesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUserWorkspacesWorkspacePermissionQueryKey(
  params: Parameters<typeof client.user.workspaces>[0],
) {
  return ['user', '/user/workspaces/{workspace}/permission', params] as const
}

export function getUserWorkspacesWorkspacePermissionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.workspaces>['permission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.workspaces>['permission']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.user.workspaces>['permission']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.workspaces>['permission']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWorkspacesWorkspacePermissionQueryKey>
  >({
    queryKey: getUserWorkspacesWorkspacePermissionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .workspaces(params)
        .permission.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUserWorkspacesWorkspacePermission<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.workspaces>['permission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.workspaces>['permission']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.workspaces>['permission']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWorkspacesWorkspacePermissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.workspaces>['permission']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserWorkspacesWorkspacePermissionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getUserWorkspacesWorkspacePermissionsRepositoriesQueryKey(
  params: Parameters<typeof client.user.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/workspaces/{workspace}/permissions/repositories', params, keyArgs] as const
}

export function getUserWorkspacesWorkspacePermissionsRepositoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWorkspacesWorkspacePermissionsRepositoriesQueryKey>
  >({
    queryKey: getUserWorkspacesWorkspacePermissionsRepositoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .workspaces(params)
        .permissions.repositories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUserWorkspacesWorkspacePermissionsRepositories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWorkspacesWorkspacePermissionsRepositoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.user.workspaces>['permissions']['repositories']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserWorkspacesWorkspacePermissionsRepositoriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getUsersSelectedUserQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{selected_user}', params] as const
}

export function getUsersSelectedUserQueryOptions<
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
    ReturnType<typeof getUsersSelectedUserQueryKey>
  >({
    queryKey: getUsersSelectedUserQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersSelectedUserQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getUsersSelectedUserGpgKeysQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{selected_user}/gpg-keys', params] as const
}

export function getUsersSelectedUserGpgKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['gpg-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserGpgKeysQueryKey>
  >({
    queryKey: getUsersSelectedUserGpgKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['gpg-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserGpgKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserGpgKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['gpg-keys']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserGpgKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostUsersSelectedUserGpgKeysMutationKey() {
  return ['users', '/users/{selected_user}/gpg-keys', 'POST'] as const
}

export function getPostUsersSelectedUserGpgKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['gpg-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['gpg-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSelectedUserGpgKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['gpg-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersSelectedUserGpgKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['gpg-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['gpg-keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['gpg-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersSelectedUserGpgKeysMutationOptions<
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

export function getUsersSelectedUserGpgKeysFingerprintQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['gpg-keys']>[0],
) {
  return ['users', '/users/{selected_user}/gpg-keys/{fingerprint}', params, params2] as const
}

export function getUsersSelectedUserGpgKeysFingerprintQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['gpg-keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserGpgKeysFingerprintQueryKey>
  >({
    queryKey: getUsersSelectedUserGpgKeysFingerprintQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['gpg-keys'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserGpgKeysFingerprint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['gpg-keys']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserGpgKeysFingerprintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserGpgKeysFingerprintQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteUsersSelectedUserGpgKeysFingerprintMutationKey() {
  return ['users', '/users/{selected_user}/gpg-keys/{fingerprint}', 'DELETE'] as const
}

export function getDeleteUsersSelectedUserGpgKeysFingerprintMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['gpg-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersSelectedUserGpgKeysFingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['gpg-keys'](params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersSelectedUserGpgKeysFingerprint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['gpg-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['gpg-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersSelectedUserGpgKeysFingerprintMutationOptions<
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

export function getUsersSelectedUserPipelinesConfigVariablesQueryKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{selected_user}/pipelines_config/variables', params] as const
}

export function getUsersSelectedUserPipelinesConfigVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserPipelinesConfigVariablesQueryKey>
  >({
    queryKey: getUsersSelectedUserPipelinesConfigVariablesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .pipelines_config.variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserPipelinesConfigVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserPipelinesConfigVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserPipelinesConfigVariablesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostUsersSelectedUserPipelinesConfigVariablesMutationKey() {
  return ['users', '/users/{selected_user}/pipelines_config/variables', 'POST'] as const
}

export function getPostUsersSelectedUserPipelinesConfigVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.users>['pipelines_config']['variables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSelectedUserPipelinesConfigVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .pipelines_config.variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersSelectedUserPipelinesConfigVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.users>['pipelines_config']['variables']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.users>['pipelines_config']['variables']['post']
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
    const mutationDefaults = getPostUsersSelectedUserPipelinesConfigVariablesMutationOptions<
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

export function getUsersSelectedUserPipelinesConfigVariablesVariableUuidQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
) {
  return [
    'users',
    '/users/{selected_user}/pipelines_config/variables/{variable_uuid}',
    params,
    params2,
  ] as const
}

export function getUsersSelectedUserPipelinesConfigVariablesVariableUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserPipelinesConfigVariablesVariableUuidQueryKey>
  >({
    queryKey: getUsersSelectedUserPipelinesConfigVariablesVariableUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .pipelines_config.variables(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserPipelinesConfigVariablesVariableUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserPipelinesConfigVariablesVariableUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserPipelinesConfigVariablesVariableUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'users',
    '/users/{selected_user}/pipelines_config/variables/{variable_uuid}',
    'PUT',
  ] as const
}

export function getPutUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .pipelines_config.variables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersSelectedUserPipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['put']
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
      getPutUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getDeleteUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'users',
    '/users/{selected_user}/pipelines_config/variables/{variable_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .pipelines_config.variables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersSelectedUserPipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['pipelines_config']['variables']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['pipelines_config']['variables']>['delete']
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
      getDeleteUsersSelectedUserPipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getUsersSelectedUserPropertiesAppKeyPropertyNameQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
) {
  return [
    'users',
    '/users/{selected_user}/properties/{app_key}/{property_name}',
    params,
    params2,
    params3,
  ] as const
}

export function getUsersSelectedUserPropertiesAppKeyPropertyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserPropertiesAppKeyPropertyNameQueryKey>
  >({
    queryKey: getUsersSelectedUserPropertiesAppKeyPropertyNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .properties(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserPropertiesAppKeyPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserPropertiesAppKeyPropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserPropertiesAppKeyPropertyNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutUsersSelectedUserPropertiesAppKeyPropertyNameMutationKey() {
  return ['users', '/users/{selected_user}/properties/{app_key}/{property_name}', 'PUT'] as const
}

export function getPutUsersSelectedUserPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersSelectedUserPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .properties(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersSelectedUserPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['put']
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
    const mutationDefaults = getPutUsersSelectedUserPropertiesAppKeyPropertyNameMutationOptions<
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

export function getDeleteUsersSelectedUserPropertiesAppKeyPropertyNameMutationKey() {
  return ['users', '/users/{selected_user}/properties/{app_key}/{property_name}', 'DELETE'] as const
}

export function getDeleteUsersSelectedUserPropertiesAppKeyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersSelectedUserPropertiesAppKeyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .properties(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersSelectedUserPropertiesAppKeyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['properties']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['properties']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.users>['properties']>>['delete']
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
    const mutationDefaults = getDeleteUsersSelectedUserPropertiesAppKeyPropertyNameMutationOptions<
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

export function getUsersSelectedUserSshKeysQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{selected_user}/ssh-keys', params] as const
}

export function getUsersSelectedUserSshKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['ssh-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserSshKeysQueryKey>
  >({
    queryKey: getUsersSelectedUserSshKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['ssh-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['ssh-keys']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserSshKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostUsersSelectedUserSshKeysMutationKey() {
  return ['users', '/users/{selected_user}/ssh-keys', 'POST'] as const
}

export function getPostUsersSelectedUserSshKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['ssh-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['ssh-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSelectedUserSshKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['ssh-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsersSelectedUserSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['ssh-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['ssh-keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['ssh-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersSelectedUserSshKeysMutationOptions<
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

export function getUsersSelectedUserSshKeysKeyIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
) {
  return ['users', '/users/{selected_user}/ssh-keys/{key_id}', params, params2] as const
}

export function getUsersSelectedUserSshKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSelectedUserSshKeysKeyIdQueryKey>
  >({
    queryKey: getUsersSelectedUserSshKeysKeyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['ssh-keys'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersSelectedUserSshKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSelectedUserSshKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSelectedUserSshKeysKeyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutUsersSelectedUserSshKeysKeyIdMutationKey() {
  return ['users', '/users/{selected_user}/ssh-keys/{key_id}', 'PUT'] as const
}

export function getPutUsersSelectedUserSshKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersSelectedUserSshKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['ssh-keys'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersSelectedUserSshKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersSelectedUserSshKeysKeyIdMutationOptions<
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

export function getDeleteUsersSelectedUserSshKeysKeyIdMutationKey() {
  return ['users', '/users/{selected_user}/ssh-keys/{key_id}', 'DELETE'] as const
}

export function getDeleteUsersSelectedUserSshKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersSelectedUserSshKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['ssh-keys'](params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersSelectedUserSshKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['ssh-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['ssh-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersSelectedUserSshKeysKeyIdMutationOptions<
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

export function getWorkspacesWorkspaceQueryKey(params: Parameters<typeof client.workspaces>[0]) {
  return ['workspaces', '/workspaces/{workspace}', params] as const
}

export function getWorkspacesWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostWorkspacesWorkspaceCodesearchMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/codesearch', 'POST'] as const
}

export function getPostWorkspacesWorkspaceCodesearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['codesearch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['codesearch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['codesearch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['codesearch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceCodesearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).codesearch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkspacesWorkspaceCodesearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['codesearch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['codesearch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workspaces>['codesearch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['codesearch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkspacesWorkspaceCodesearchMutationOptions<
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

export function getWorkspacesWorkspaceHooksQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/hooks', params] as const
}

export function getWorkspacesWorkspaceHooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['hooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceHooksQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceHooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceHooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['hooks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceHooksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostWorkspacesWorkspaceHooksMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/hooks', 'POST'] as const
}

export function getPostWorkspacesWorkspaceHooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['hooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['hooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkspacesWorkspaceHooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['hooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workspaces>['hooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['hooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkspacesWorkspaceHooksMutationOptions<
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

export function getWorkspacesWorkspaceHooksUidQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/hooks/{uid}', params, params2] as const
}

export function getWorkspacesWorkspaceHooksUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceHooksUidQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceHooksUidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .hooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceHooksUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceHooksUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceHooksUidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspaceHooksUidMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/hooks/{uid}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceHooksUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceHooksUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).hooks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspaceHooksUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWorkspacesWorkspaceHooksUidMutationOptions<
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

export function getDeleteWorkspacesWorkspaceHooksUidMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/hooks/{uid}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceHooksUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceHooksUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).hooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspaceHooksUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['hooks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['hooks']>['delete']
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
    const mutationDefaults = getDeleteWorkspacesWorkspaceHooksUidMutationOptions<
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

export function getWorkspacesWorkspaceMembersQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/members', params] as const
}

export function getWorkspacesWorkspaceMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceMembersQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['members']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getWorkspacesWorkspaceMembersMemberQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['members']>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/members/{member}', params, params2] as const
}

export function getWorkspacesWorkspaceMembersMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceMembersMemberQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceMembersMemberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceMembersMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['members']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceMembersMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['members']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceMembersMemberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspacePermissionsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace}/permissions', params, keyArgs] as const
}

export function getWorkspacesWorkspacePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePermissionsQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['permissions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getWorkspacesWorkspacePermissionsRepositoriesQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.workspaces>['permissions']['repositories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace}/permissions/repositories',
    params,
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspacePermissionsRepositoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.workspaces>['permissions']['repositories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePermissionsRepositoriesQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePermissionsRepositoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .permissions.repositories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePermissionsRepositories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePermissionsRepositoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.workspaces>['permissions']['repositories']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePermissionsRepositoriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspacePermissionsRepositoriesRepoSlugQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['permissions']['repositories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace}/permissions/repositories/{repo_slug}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspacePermissionsRepositoriesRepoSlugQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['permissions']['repositories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePermissionsRepositoriesRepoSlugQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePermissionsRepositoriesRepoSlugQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .permissions.repositories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePermissionsRepositoriesRepoSlug<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['permissions']['repositories']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePermissionsRepositoriesRepoSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['permissions']['repositories']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePermissionsRepositoriesRepoSlugQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/identity/oidc/.well-known/openid-configuration',
    params,
  ] as const
}

export function getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<
      typeof client.workspaces
    >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.workspaces
          >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationQueryKey
    >
  >({
    queryKey:
      getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].identity.oidc['.well-known']['openid-configuration'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.workspaces
              >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.workspaces
      >['pipelines-config']['identity']['oidc']['.well-known']['openid-configuration']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
}

export function getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/identity/oidc/keys.json',
    params,
  ] as const
}

export function getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['keys.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['keys.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.workspaces>['pipelines-config']['identity']['oidc']['keys.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.workspaces
          >['pipelines-config']['identity']['oidc']['keys.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].identity.oidc['keys.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['keys.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.workspaces
        >['pipelines-config']['identity']['oidc']['keys.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.workspaces
              >['pipelines-config']['identity']['oidc']['keys.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.workspaces
      >['pipelines-config']['identity']['oidc']['keys.json']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspacePipelinesConfigRunnersQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/pipelines-config/runners', params] as const
}

export function getWorkspacesWorkspacePipelinesConfigRunnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePipelinesConfigRunnersQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePipelinesConfigRunnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].runners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePipelinesConfigRunners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePipelinesConfigRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.workspaces>['pipelines-config']['runners']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePipelinesConfigRunnersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostWorkspacesWorkspacePipelinesConfigRunnersMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/pipelines-config/runners', 'POST'] as const
}

export function getPostWorkspacesWorkspacePipelinesConfigRunnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspacePipelinesConfigRunnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].runners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkspacesWorkspacePipelinesConfigRunners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.workspaces>['pipelines-config']['runners']['post']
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
    const mutationDefaults = getPostWorkspacesWorkspacePipelinesConfigRunnersMutationOptions<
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

export function getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/runners/{runner_uuid}',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].runners(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/runners/{runner_uuid}',
    'PUT',
  ] as const
}

export function getPutWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].runners(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['put']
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
      getPutWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationOptions<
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

export function getDeleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/runners/{runner_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].runners(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['runners']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['pipelines-config']['runners']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.workspaces>['pipelines-config']['runners']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.workspaces>['pipelines-config']['runners']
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
      getDeleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuidMutationOptions<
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

export function getWorkspacesWorkspacePipelinesConfigVariablesQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/pipelines-config/variables', params] as const
}

export function getWorkspacesWorkspacePipelinesConfigVariablesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePipelinesConfigVariablesQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePipelinesConfigVariablesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePipelinesConfigVariables<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePipelinesConfigVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.workspaces>['pipelines-config']['variables']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePipelinesConfigVariablesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostWorkspacesWorkspacePipelinesConfigVariablesMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/pipelines-config/variables', 'POST'] as const
}

export function getPostWorkspacesWorkspacePipelinesConfigVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspacePipelinesConfigVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkspacesWorkspacePipelinesConfigVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.workspaces>['pipelines-config']['variables']['post']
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
    const mutationDefaults = getPostWorkspacesWorkspacePipelinesConfigVariablesMutationOptions<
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

export function getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/variables/{variable_uuid}',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].variables(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePipelinesConfigVariablesVariableUuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.workspaces>['pipelines-config']['variables']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['pipelines-config']['variables']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/variables/{variable_uuid}',
    'PUT',
  ] as const
}

export function getPutWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].variables(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspacePipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.workspaces>['pipelines-config']['variables']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['pipelines-config']['variables']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['put']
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
      getPutWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getDeleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/pipelines-config/variables/{variable_uuid}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['pipelines-config']['variables']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        ['pipelines-config'].variables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['pipelines-config']['variables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.workspaces>['pipelines-config']['variables']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['pipelines-config']['variables']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.workspaces>['pipelines-config']['variables']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.workspaces>['pipelines-config']['variables']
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
      getDeleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidMutationOptions<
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

export function getWorkspacesWorkspaceProjectsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/projects', params] as const
}

export function getWorkspacesWorkspaceProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostWorkspacesWorkspaceProjectsMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/projects', 'POST'] as const
}

export function getPostWorkspacesWorkspaceProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkspacesWorkspaceProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkspacesWorkspaceProjectsMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/projects/{project_key}', params, params2] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['projects']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/projects/{project_key}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceProjectsProjectKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).projects(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspaceProjectsProjectKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['put']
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
    const mutationDefaults = getPutWorkspacesWorkspaceProjectsProjectKeyMutationOptions<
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

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyMutationKey() {
  return ['workspaces', '/workspaces/{workspace}/projects/{project_key}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceProjectsProjectKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspaceProjectsProjectKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['delete']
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
    const mutationDefaults = getDeleteWorkspacesWorkspaceProjectsProjectKeyMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyBranchingModelQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/branching-model',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyBranchingModelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyBranchingModelQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyBranchingModelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['branching-model'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyBranchingModel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyBranchingModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['projects']>['branching-model']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyBranchingModelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/branching-model/settings',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.workspaces>['projects']
    >['branching-model']['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['branching-model']['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['branching-model'].settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['branching-model']['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.workspaces>['projects']
      >['branching-model']['settings']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/branching-model/settings',
    'PUT',
  ] as const
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['branching-model']['settings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['branching-model'].settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['branching-model']['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['branching-model']['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['branching-model']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['branching-model']['settings']['put']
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
      getPutWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/default-reviewers',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['default-reviewers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyDefaultReviewers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['default-reviewers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/default-reviewers/{selected_user}',
    params,
    params2,
    params3,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['default-reviewers'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/default-reviewers/{selected_user}',
    'PUT',
  ] as const
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['default-reviewers'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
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
      getPutWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationOptions<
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

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/default-reviewers/{selected_user}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['default-reviewers'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['default-reviewers']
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
      getDeleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyDeployKeysQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/deploy-keys',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyDeployKeysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDeployKeysQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyDeployKeysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['deploy-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyDeployKeys<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDeployKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyDeployKeysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostWorkspacesWorkspaceProjectsProjectKeyDeployKeysMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/deploy-keys',
    'POST',
  ] as const
}

export function getPostWorkspacesWorkspaceProjectsProjectKeyDeployKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceProjectsProjectKeyDeployKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['deploy-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkspacesWorkspaceProjectsProjectKeyDeployKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']['post']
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
    const mutationDefaults = getPostWorkspacesWorkspaceProjectsProjectKeyDeployKeysMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
  >[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/deploy-keys/{key_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['deploy-keys'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/deploy-keys/{key_id}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['deploy-keys'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.workspaces>['projects']>['deploy-keys']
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
      getDeleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/groups',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.workspaces>['projects']
    >['permissions-config']['groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['groups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.workspaces>['projects']
      >['permissions-config']['groups']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/groups/{group_slug}',
    params,
    params2,
    params3,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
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
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['permissions-config']['groups']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugQueryKey
    >
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].groups(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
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
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workspaces>['projects']
                >['permissions-config']['groups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/groups/{group_slug}',
    'PUT',
  ] as const
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['permissions-config']['groups']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].groups(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workspaces>['projects']
                >['permissions-config']['groups']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['groups']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['groups']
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
      getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationOptions<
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

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/groups/{group_slug}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['permissions-config']['groups']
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
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].groups(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['groups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['groups']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workspaces>['projects']
                >['permissions-config']['groups']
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
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['groups']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['groups']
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
      getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlugMutationOptions<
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

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/users',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.workspaces>['projects']
    >['permissions-config']['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.workspaces>['projects']
        >['permissions-config']['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.workspaces>['projects']
      >['permissions-config']['users']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/users/{selected_user_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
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
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['permissions-config']['users']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdQueryKey
    >
  >({
    queryKey: getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].users(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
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
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workspaces>['projects']
                >['permissions-config']['users']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/users/{selected_user_id}',
    'PUT',
  ] as const
}

export function getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['permissions-config']['users']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].users(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workspaces>['projects']
                >['permissions-config']['users']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['users']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['users']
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
      getPutWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationOptions<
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

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationKey() {
  return [
    'workspaces',
    '/workspaces/{workspace}/projects/{project_key}/permissions-config/users/{selected_user_id}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.workspaces>['projects']
            >['permissions-config']['users']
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
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects(params2)
        ['permissions-config'].users(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.workspaces>['projects']
          >['permissions-config']['users']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['projects']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['projects']>['permissions-config']['users']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.workspaces>['projects']
                >['permissions-config']['users']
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
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['users']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workspaces>['projects']
              >['permissions-config']['users']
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
      getDeleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserIdMutationOptions<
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

export function getWorkspacesWorkspacePullrequestsSelectedUserQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pullrequests']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace}/pullrequests/{selected_user}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspacePullrequestsSelectedUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['pullrequests']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspacePullrequestsSelectedUserQueryKey>
  >({
    queryKey: getWorkspacesWorkspacePullrequestsSelectedUserQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .pullrequests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspacePullrequestsSelectedUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  params2: () => Parameters<ReturnType<typeof client.workspaces>['pullrequests']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspacePullrequestsSelectedUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['pullrequests']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspacePullrequestsSelectedUserQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWorkspacesWorkspaceSettingsGpgPublicKeyQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace}/settings/gpg/public-key', params] as const
}

export function getWorkspacesWorkspaceSettingsGpgPublicKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<
    ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceSettingsGpgPublicKeyQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceSettingsGpgPublicKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .settings.gpg['public-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkspacesWorkspaceSettingsGpgPublicKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceSettingsGpgPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.workspaces>['settings']['gpg']['public-key']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceSettingsGpgPublicKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}
