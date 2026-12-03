import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApplicationKey() {
  return ['application'] as const
}

export function getAuthorizeKey() {
  return ['authorize'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getGithubKey() {
  return ['github'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getLogsSocketKey() {
  return ['logs-socket'] as const
}

export function getNewsfeedsKey() {
  return ['newsfeeds'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOrganisationsKey() {
  return ['organisations'] as const
}

export function getPasswordForgottenKey() {
  return ['password_forgotten'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSelfKey() {
  return ['self'] as const
}

export function getSummaryKey() {
  return ['summary'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getVendorKey() {
  return ['vendor'] as const
}

export function getOpenapiQueryKey() {
  return ['', '//openapi'] as const
}

export function getOpenapiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: Parameters<typeof client.openapi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiQueryKey>
  >({
    queryKey: getOpenapiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApplicationAppIdEnvironmentQueryKey(
  params: Parameters<typeof client.application>[0],
  options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['application', '/application/{appId}/environment', params, keyArgs] as const
}

export function getApplicationAppIdEnvironmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.application>[0],
  options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationAppIdEnvironmentQueryKey>
  >({
    queryKey: getApplicationAppIdEnvironmentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .application(params)
        .environment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApplicationAppIdEnvironment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.application>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApplicationAppIdEnvironmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApplicationAppIdEnvironmentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApplicationAppIdEnvironmentMutationKey() {
  return ['application', '/application/{appId}/environment', 'PUT'] as const
}

export function getPutApplicationAppIdEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
      options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApplicationAppIdEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.application(params).environment.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApplicationAppIdEnvironment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.application>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
            options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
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
    const mutationDefaults = getPutApplicationAppIdEnvironmentMutationOptions<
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

export function getPostAuthorizeMutationKey() {
  return ['authorize', '/authorize', 'POST'] as const
}

export function getPostAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authorize.post>[0]
      options?: Parameters<typeof client.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.authorize.post>[0]
            options?: Parameters<typeof client.authorize.post>[1]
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
    const mutationDefaults = getPostAuthorizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsEventSocketQueryKey() {
  return ['events', '/events/event-socket'] as const
}

export function getEventsEventSocketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.events)['event-socket']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventSocketQueryKey>
  >({
    queryKey: getEventsEventSocketQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['event-socket'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventSocket<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventSocketQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['event-socket']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsEventSocketQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubQueryKey() {
  return ['github', '/github'] as const
}

export function getGithubQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.get>>['error'], null>,
>(options?: Parameters<typeof client.github.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubQueryKey>
  >({
    queryKey: getGithubQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithub<
  TData = Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubApplicationsQueryKey() {
  return ['github', '/github/applications'] as const
}

export function getGithubApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.github.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.applications.get>>['error'], null>,
>(options?: Parameters<typeof client.github.applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubApplicationsQueryKey>
  >({
    queryKey: getGithubApplicationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.github.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.github.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGithubApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubCallbackQueryKey(
  options?: Parameters<typeof client.github.callback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/callback', keyArgs] as const
}

export function getGithubCallbackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.callback.get>>['error'], null>,
>(options?: Parameters<typeof client.github.callback.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubCallbackQueryKey>
  >({
    queryKey: getGithubCallbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.callback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubCallback<
  TData = Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.callback.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubCallbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.callback.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubCallbackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubEmailsQueryKey() {
  return ['github', '/github/emails'] as const
}

export function getGithubEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.github.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubEmailsQueryKey>
  >({
    queryKey: getGithubEmailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubEmails<
  TData = Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.emails.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubEmailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.emails.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubEmailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubKeysQueryKey() {
  return ['github', '/github/keys'] as const
}

export function getGithubKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.github.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubKeysQueryKey>
  >({
    queryKey: getGithubKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubKeys<
  TData = Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubLinkQueryKey(options?: Parameters<typeof client.github.link.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/link', keyArgs] as const
}

export function getGithubLinkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.get>>['error'], null>,
>(options?: Parameters<typeof client.github.link.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubLinkQueryKey>
  >({
    queryKey: getGithubLinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubLink<
  TData = Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubLinkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.link.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubLinkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteGithubLinkMutationKey() {
  return ['github', '/github/link', 'DELETE'] as const
}

export function getDeleteGithubLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.github.link.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.github.link.delete>[0]
      options?: Parameters<typeof client.github.link.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGithubLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.github.link.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGithubLink<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.github.link.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.github.link.delete>[0]
            options?: Parameters<typeof client.github.link.delete>[1]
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
    const mutationDefaults = getDeleteGithubLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGithubLoginQueryKey(options?: Parameters<typeof client.github.login.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/login', keyArgs] as const
}

export function getGithubLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.login.get>>['error'], null>,
>(options?: Parameters<typeof client.github.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubLoginQueryKey>
  >({
    queryKey: getGithubLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubLogin<
  TData = Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.login.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubLoginQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGithubRedeployMutationKey() {
  return ['github', '/github/redeploy', 'POST'] as const
}

export function getPostGithubRedeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.github.redeploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.github.redeploy.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.github.redeploy.post>[0]
      options?: Parameters<typeof client.github.redeploy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGithubRedeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.github.redeploy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGithubRedeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.github.redeploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.github.redeploy.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.github.redeploy.post>[0]
            options?: Parameters<typeof client.github.redeploy.post>[1]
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
    const mutationDefaults = getPostGithubRedeployMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGithubSignupQueryKey(options?: Parameters<typeof client.github.signup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/signup', keyArgs] as const
}

export function getGithubSignupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.get>>['error'], null>,
>(options?: Parameters<typeof client.github.signup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubSignupQueryKey>
  >({
    queryKey: getGithubSignupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.signup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubSignup<
  TData = Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubSignupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.signup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubSignupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGithubSignupMutationKey() {
  return ['github', '/github/signup', 'POST'] as const
}

export function getPostGithubSignupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.github.signup.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.github.signup.post>[0]
      options?: Parameters<typeof client.github.signup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGithubSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.github.signup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGithubSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.github.signup.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.github.signup.post>[0]
            options?: Parameters<typeof client.github.signup.post>[1]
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
    const mutationDefaults = getPostGithubSignupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGithubUsernameQueryKey() {
  return ['github', '/github/username'] as const
}

export function getGithubUsernameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.username.get>>['error'], null>,
>(options?: Parameters<typeof client.github.username.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubUsernameQueryKey>
  >({
    queryKey: getGithubUsernameQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubUsername<
  TData = Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.username.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGithubUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.username.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubUsernameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLogsSocketAppIdQueryKey(params: Parameters<(typeof client)['logs-socket']>[0]) {
  return ['logs-socket', '/logs-socket/{appId}', params] as const
}

export function getLogsSocketAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['logs-socket']>[0],
  options?: Parameters<ReturnType<(typeof client)['logs-socket']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsSocketAppIdQueryKey>
  >({
    queryKey: getLogsSocketAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['logs-socket'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogsSocketAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['logs-socket']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsSocketAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['logs-socket']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsSocketAppIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLogsDrainsQueryKey() {
  return ['logs', '/logs/drains'] as const
}

export function getLogsDrainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.drains.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.drains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsDrainsQueryKey>
  >({
    queryKey: getLogsDrainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.drains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogsDrains<
  TData = Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.drains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogsDrainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.drains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsDrainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutLogsDrainsDrainIdMutationKey() {
  return ['logs', '/logs/drains/{drainId}', 'PUT'] as const
}

export function getPutLogsDrainsDrainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs.drains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
      options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLogsDrainsDrainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.drains(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLogsDrainsDrainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs.drains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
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
    const mutationDefaults = getPutLogsDrainsDrainIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLogsLogsChunkedAppIdQueryKey(
  params: Parameters<(typeof client.logs)['logs-chunked']>[0],
  options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/logs-chunked/{appId}', params, keyArgs] as const
}

export function getLogsLogsChunkedAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.logs)['logs-chunked']>[0],
  options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLogsChunkedAppIdQueryKey>
  >({
    queryKey: getLogsLogsChunkedAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs['logs-chunked'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogsLogsChunkedAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.logs)['logs-chunked']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsLogsChunkedAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLogsLogsChunkedAppIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLogsLogsSocketAppIdQueryKey(
  params: Parameters<(typeof client.logs)['logs-socket']>[0],
  options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/logs-socket/{appId}', params, keyArgs] as const
}

export function getLogsLogsSocketAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.logs)['logs-socket']>[0],
  options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLogsSocketAppIdQueryKey>
  >({
    queryKey: getLogsLogsSocketAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs['logs-socket'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogsLogsSocketAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.logs)['logs-socket']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsLogsSocketAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLogsLogsSocketAppIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLogsAppIdQueryKey(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/{appId}', params, keyArgs] as const
}

export function getLogsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsAppIdQueryKey>
  >({
    queryKey: getLogsAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsAppIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLogsAppIdDrainsQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{appId}/drains', params] as const
}

export function getLogsAppIdDrainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['drains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsAppIdDrainsQueryKey>
  >({
    queryKey: getLogsAppIdDrainsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .drains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsAppIdDrains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsAppIdDrainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['drains']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsAppIdDrainsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostLogsAppIdDrainsMutationKey() {
  return ['logs', '/logs/{appId}/drains', 'POST'] as const
}

export function getPostLogsAppIdDrainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogsAppIdDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs(params).drains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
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
    const mutationDefaults = getPostLogsAppIdDrainsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLogsAppIdDrainsIdOrUrlQueryKey(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
) {
  return ['logs', '/logs/{appId}/drains/:idOrUrl', params, params2] as const
}

export function getLogsAppIdDrainsIdOrUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsAppIdDrainsIdOrUrlQueryKey>
  >({
    queryKey: getLogsAppIdDrainsIdOrUrlQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .drains(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsAppIdDrainsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.logs>[0],
  params2: () => Parameters<ReturnType<typeof client.logs>['drains']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsAppIdDrainsIdOrUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLogsAppIdDrainsIdOrUrlQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteLogsAppIdDrainsIdOrUrlMutationKey() {
  return ['logs', '/logs/{appId}/drains/:idOrUrl', 'DELETE'] as const
}

export function getDeleteLogsAppIdDrainsIdOrUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.logs>[0],
  params2: Parameters<ReturnType<typeof client.logs>['drains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLogsAppIdDrainsIdOrUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs(params).drains(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs>[0],
  params2: () => Parameters<ReturnType<typeof client.logs>['drains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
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
    const mutationDefaults = getDeleteLogsAppIdDrainsIdOrUrlMutationOptions<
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

export function getLogsAppIdSseQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{appId}/sse', params] as const
}

export function getLogsAppIdSseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['sse']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsAppIdSseQueryKey>
  >({
    queryKey: getLogsAppIdSseQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .sse.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsAppIdSse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsAppIdSseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['sse']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsAppIdSseQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getNewsfeedsBlogQueryKey() {
  return ['newsfeeds', '/newsfeeds/blog'] as const
}

export function getNewsfeedsBlogQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>['error'], null>,
>(options?: Parameters<typeof client.newsfeeds.blog.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewsfeedsBlogQueryKey>
  >({
    queryKey: getNewsfeedsBlogQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.newsfeeds.blog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNewsfeedsBlog<
  TData = Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNewsfeedsBlogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.newsfeeds.blog.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewsfeedsBlogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNewsfeedsEngineeringQueryKey() {
  return ['newsfeeds', '/newsfeeds/engineering'] as const
}

export function getNewsfeedsEngineeringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>['error'], null>,
>(options?: Parameters<typeof client.newsfeeds.engineering.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewsfeedsEngineeringQueryKey>
  >({
    queryKey: getNewsfeedsEngineeringQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.newsfeeds.engineering.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNewsfeedsEngineering<
  TData = Extract<
    Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNewsfeedsEngineeringQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.newsfeeds.engineering.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewsfeedsEngineeringQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationsEmailhooksOwnerIdQueryKey(
  params: Parameters<typeof client.notifications.emailhooks>[0],
) {
  return ['notifications', '/notifications/emailhooks/{ownerId}', params] as const
}

export function getNotificationsEmailhooksOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsEmailhooksOwnerIdQueryKey>
  >({
    queryKey: getNotificationsEmailhooksOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications
        .emailhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsEmailhooksOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications.emailhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsEmailhooksOwnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsEmailhooksOwnerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNotificationsEmailhooksOwnerIdMutationKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}', 'POST'] as const
}

export function getPostNotificationsEmailhooksOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications.emailhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsEmailhooksOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.emailhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsEmailhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications.emailhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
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
    const mutationDefaults = getPostNotificationsEmailhooksOwnerIdMutationOptions<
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

export function getPutNotificationsEmailhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}/:id', 'PUT'] as const
}

export function getPutNotificationsEmailhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.emailhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsEmailhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .emailhooks(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutNotificationsEmailhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications.emailhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.notifications.emailhooks>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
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
    const mutationDefaults = getPutNotificationsEmailhooksOwnerIdIdMutationOptions<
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

export function getDeleteNotificationsEmailhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}/:id', 'DELETE'] as const
}

export function getDeleteNotificationsEmailhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications.emailhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.emailhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsEmailhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .emailhooks(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationsEmailhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications.emailhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.notifications.emailhooks>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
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
    const mutationDefaults = getDeleteNotificationsEmailhooksOwnerIdIdMutationOptions<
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

export function getNotificationsInfoEventsQueryKey() {
  return ['notifications', '/notifications/info/events'] as const
}

export function getNotificationsInfoEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.info.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.info.events.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.info.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.info.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsInfoEventsQueryKey>
  >({
    queryKey: getNotificationsInfoEventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.info.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsInfoEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.info.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.info.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.info.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsInfoEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.info.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsInfoEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationsInfoWebhookformatsQueryKey() {
  return ['notifications', '/notifications/info/webhookformats'] as const
}

export function getNotificationsInfoWebhookformatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.notifications.info.webhookformats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsInfoWebhookformatsQueryKey>
  >({
    queryKey: getNotificationsInfoWebhookformatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.info.webhookformats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsInfoWebhookformats<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsInfoWebhookformatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.info.webhookformats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsInfoWebhookformatsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNotificationsWebhooksOwnerIdQueryKey(
  params: Parameters<typeof client.notifications.webhooks>[0],
) {
  return ['notifications', '/notifications/webhooks/{ownerId}', params] as const
}

export function getNotificationsWebhooksOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.notifications.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsWebhooksOwnerIdQueryKey>
  >({
    queryKey: getNotificationsWebhooksOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsWebhooksOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsWebhooksOwnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsWebhooksOwnerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNotificationsWebhooksOwnerIdMutationKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}', 'POST'] as const
}

export function getPostNotificationsWebhooksOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsWebhooksOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.webhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsWebhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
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
    const mutationDefaults = getPostNotificationsWebhooksOwnerIdMutationOptions<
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

export function getPutNotificationsWebhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}/:id', 'PUT'] as const
}

export function getPutNotificationsWebhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.webhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsWebhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .webhooks(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutNotificationsWebhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.notifications.webhooks>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']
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
    const mutationDefaults = getPutNotificationsWebhooksOwnerIdIdMutationOptions<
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

export function getDeleteNotificationsWebhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}/:id', 'DELETE'] as const
}

export function getDeleteNotificationsWebhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.notifications.webhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsWebhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .webhooks(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationsWebhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.notifications.webhooks>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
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
    const mutationDefaults = getDeleteNotificationsWebhooksOwnerIdIdMutationOptions<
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

export function getPostOauthAccessTokenMutationKey() {
  return ['oauth', '/oauth/access_token', 'POST'] as const
}

export function getPostOauthAccessTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.access_token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.access_token.post>[0]
      options?: Parameters<typeof client.oauth.access_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.access_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.access_token.post>[0]
            options?: Parameters<typeof client.oauth.access_token.post>[1]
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
    const mutationDefaults = getPostOauthAccessTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAccessTokenQueryMutationKey() {
  return ['oauth', '/oauth/access_token_query', 'POST'] as const
}

export function getPostOauthAccessTokenQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.access_token_query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.access_token_query.post>[0]
      options?: Parameters<typeof client.oauth.access_token_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAccessTokenQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.access_token_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAccessTokenQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token_query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.access_token_query.post>[0]
            options?: Parameters<typeof client.oauth.access_token_query.post>[1]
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
    const mutationDefaults = getPostOauthAccessTokenQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauthAuthorizeQueryKey(
  options?: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizeQueryKey>
  >({
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauthAuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauthAuthorizeMutationKey() {
  return ['oauth', '/oauth/authorize', 'POST'] as const
}

export function getPostOauthAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.authorize.post>[0]
      options?: Parameters<typeof client.oauth.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.authorize.post>[0]
            options?: Parameters<typeof client.oauth.authorize.post>[1]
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
    const mutationDefaults = getPostOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthRequestTokenMutationKey() {
  return ['oauth', '/oauth/request_token', 'POST'] as const
}

export function getPostOauthRequestTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.request_token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.request_token.post>[0]
      options?: Parameters<typeof client.oauth.request_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRequestTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.request_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthRequestToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.request_token.post>[0]
            options?: Parameters<typeof client.oauth.request_token.post>[1]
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
    const mutationDefaults = getPostOauthRequestTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthRequestTokenQueryMutationKey() {
  return ['oauth', '/oauth/request_token_query', 'POST'] as const
}

export function getPostOauthRequestTokenQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.request_token_query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.request_token_query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.request_token_query.post>[0]
      options?: Parameters<typeof client.oauth.request_token_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRequestTokenQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.request_token_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthRequestTokenQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.request_token_query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token_query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.request_token_query.post>[0]
            options?: Parameters<typeof client.oauth.request_token_query.post>[1]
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
    const mutationDefaults = getPostOauthRequestTokenQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauthRightsQueryKey() {
  return ['oauth', '/oauth/rights'] as const
}

export function getOauthRightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.rights.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth.rights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthRightsQueryKey>
  >({
    queryKey: getOauthRightsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.rights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthRights<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.rights.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauthRightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.rights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauthRightsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOrganisationsQueryKey(options?: Parameters<typeof client.organisations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations', keyArgs] as const
}

export function getOrganisationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options?: Parameters<typeof client.organisations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsQueryKey>
  >({
    queryKey: getOrganisationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organisations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganisationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOrganisationsMutationKey() {
  return ['organisations', '/organisations', 'POST'] as const
}

export function getPostOrganisationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organisations.post>[0]
      options?: Parameters<typeof client.organisations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organisations.post>[0]
            options?: Parameters<typeof client.organisations.post>[1]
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
    const mutationDefaults = getPostOrganisationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganisationsIdQueryKey(params: Parameters<typeof client.organisations>[0]) {
  return ['organisations', '/organisations/{id}', params] as const
}

export function getOrganisationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdQueryKey>
  >({
    queryKey: getOrganisationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganisationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutOrganisationsIdMutationKey() {
  return ['organisations', '/organisations/{id}', 'PUT'] as const
}

export function getPutOrganisationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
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
    const mutationDefaults = getPutOrganisationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOrganisationsIdMutationKey() {
  return ['organisations', '/organisations/{id}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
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
    const mutationDefaults = getDeleteOrganisationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonprovidersQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/addonproviders', params] as const
}

export function getOrganisationsIdAddonprovidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonproviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonprovidersMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders', 'POST'] as const
}

export function getPostOrganisationsIdAddonprovidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).addonproviders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddonproviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['addonproviders']['post']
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
    const mutationDefaults = getPostOrganisationsIdAddonprovidersMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersProviderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonprovidersProviderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersProviderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdAddonprovidersProviderIdMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}', 'PUT'] as const
}

export function getPutOrganisationsIdAddonprovidersProviderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonprovidersProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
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
    const mutationDefaults = getPutOrganisationsIdAddonprovidersProviderIdMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonprovidersProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdAddonprovidersProviderIdMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdFeaturesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonprovidersProviderIdFeatures<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['features']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersProviderIdFeaturesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features',
    'POST',
  ] as const
}

export function getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .features.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddonprovidersProviderIdFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['features']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['features']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['features']['post']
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
    const mutationDefaults = getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .features(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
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
      getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdPlansQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdPlansQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdPlansQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersProviderIdPlansQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonprovidersProviderIdPlans<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['plans']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdPlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersProviderIdPlansQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonprovidersProviderIdPlansMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}/plans', 'POST'] as const
}

export function getPostOrganisationsIdAddonprovidersProviderIdPlansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersProviderIdPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddonprovidersProviderIdPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['plans']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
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
    const mutationDefaults = getPostOrganisationsIdAddonprovidersProviderIdPlansMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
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
      getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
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
      getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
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

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['features']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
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
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans(params3)
        .features(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['features']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                  >['features']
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
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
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
      getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['features']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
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
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .plans(params3)
        .features(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['features']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                  >['features']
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
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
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
      getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdSsoQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/sso',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdSsoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdSsoQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersProviderIdSsoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .sso.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonprovidersProviderIdSso<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdSsoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersProviderIdSsoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonprovidersProviderIdTagsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/tags',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdTagsQueryKey>
  >({
    queryKey: getOrganisationsIdAddonprovidersProviderIdTagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonprovidersProviderIdTags<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonprovidersProviderIdTagsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonprovidersProviderIdTestersMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/testers',
    'POST',
  ] as const
}

export function getPostOrganisationsIdAddonprovidersProviderIdTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersProviderIdTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addonproviders(params2)
        .testers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddonprovidersProviderIdTesters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['testers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['testers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['testers']['post']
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
    const mutationDefaults = getPostOrganisationsIdAddonprovidersProviderIdTestersMutationOptions<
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

export function getOrganisationsIdAddonsQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/addons', params] as const
}

export function getOrganisationsIdAddonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['addons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonsMutationKey() {
  return ['organisations', '/organisations/{id}/addons', 'POST'] as const
}

export function getPostOrganisationsIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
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
    const mutationDefaults = getPostOrganisationsIdAddonsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonsPreordersMutationKey() {
  return ['organisations', '/organisations/{id}/addons/preorders', 'POST'] as const
}

export function getPostOrganisationsIdAddonsPreordersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addons']['preorders']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['addons']['preorders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonsPreordersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addons.preorders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddonsPreorders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organisations>['addons']['preorders']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['addons']['preorders']['post']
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
    const mutationDefaults = getPostOrganisationsIdAddonsPreordersMutationOptions<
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

export function getOrganisationsIdAddonsAddonIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}', params, params2] as const
}

export function getOrganisationsIdAddonsAddonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdAddonsAddonIdMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}', 'PUT'] as const
}

export function getPutOrganisationsIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).addons(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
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
    const mutationDefaults = getPutOrganisationsIdAddonsAddonIdMutationOptions<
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

export function getDeleteOrganisationsIdAddonsAddonIdMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdAddonsAddonIdMutationOptions<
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

export function getOrganisationsIdAddonsAddonIdApplicationsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/applications',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonsAddonIdApplicationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdApplicationsQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdApplicationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdApplications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdApplicationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonsAddonIdEnvQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}/env', params, params2] as const
}

export function getOrganisationsIdAddonsAddonIdEnvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdEnvQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdEnvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdEnv<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdEnvQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonsAddonIdInstancesQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/instances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganisationsIdAddonsAddonIdInstancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdInstancesQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdInstancesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdInstances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdInstancesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .instances(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonsAddonIdMigrationsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/migrations',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdAddonsAddonIdMigrationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdMigrationsQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdMigrationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .migrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdMigrations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdMigrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdMigrationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdAddonsAddonIdMigrationsMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/migrations', 'POST'] as const
}

export function getPostOrganisationsIdAddonsAddonIdMigrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonsAddonIdMigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .migrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdAddonsAddonIdMigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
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
    const mutationDefaults = getPostOrganisationsIdAddonsAddonIdMigrationsMutationOptions<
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

export function getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .migrations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdMigrationsMigrationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonsAddonIdSsoQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}/sso', params, params2] as const
}

export function getOrganisationsIdAddonsAddonIdSsoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdSsoQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdSsoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .sso.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdSso<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdSsoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdSsoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdAddonsAddonIdTagsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
) {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags', params, params2] as const
}

export function getOrganisationsIdAddonsAddonIdTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdAddonsAddonIdTagsQueryKey>
  >({
    queryKey: getOrganisationsIdAddonsAddonIdTagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdAddonsAddonIdTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdAddonsAddonIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdAddonsAddonIdTagsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdAddonsAddonIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags/{tag}', 'PUT'] as const
}

export function getPutOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .tags(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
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
    const mutationDefaults = getPutOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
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

export function getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .addons(params2)
        .tags(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['addons']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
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
    const mutationDefaults = getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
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

export function getOrganisationsIdApplicationsQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/applications', params] as const
}

export function getOrganisationsIdApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['applications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['applications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdApplicationsMutationKey() {
  return ['organisations', '/organisations/{id}/applications', 'POST'] as const
}

export function getPostOrganisationsIdApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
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
    const mutationDefaults = getPostOrganisationsIdApplicationsMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return ['organisations', '/organisations/{id}/applications/{appId}', params, params2] as const
}

export function getOrganisationsIdApplicationsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdAddonsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdAddonsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdAddonsQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdAddonsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdAddons<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdAddonsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdApplicationsAppIdAddonsMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/addons', 'POST'] as const
}

export function getPostOrganisationsIdApplicationsAppIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdApplicationsAppIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['addons']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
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
    const mutationDefaults = getPostOrganisationsIdApplicationsAppIdAddonsMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons/env',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdAddonsEnvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['addons']['env']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .addons.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdAddonsEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['addons']['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdAddonsEnvQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons/{addonId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .addons(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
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
    const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationOptions<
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

export function getPutOrganisationsIdApplicationsAppIdBranchMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/branch', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .branch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdBranchMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdBranchesQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/branches',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdBranchesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdBranchesQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdBranchesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdBranches<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['branches']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdBranchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdBranchesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdBuildflavorMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/buildflavor', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdBuildflavorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdBuildflavorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .buildflavor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdBuildflavor<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['buildflavor']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['buildflavor']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['buildflavor']['put']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdBuildflavorMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdDependenciesQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDependenciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdDependenciesQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdDependenciesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdDependencies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['dependencies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDependenciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdDependenciesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/env',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDependenciesEnvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.organisations>['applications']
    >['dependencies']['env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['dependencies']['env']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .dependencies.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdDependenciesEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['dependencies']['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['dependencies']['env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdDependenciesEnvQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .dependencies(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organisations>['applications']
                  >['dependencies']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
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
      getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .dependencies(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organisations>['applications']
                  >['dependencies']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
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
      getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdDependentsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependents',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDependentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdDependentsQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdDependentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdDependents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['dependents']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDependentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdDependentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdApplicationsAppIdDeploymentsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdDeploymentsQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdDeploymentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdDeploymentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .deployments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['instances']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .deployments(params3)
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
                >['instances']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
              >['instances']['delete']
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
      getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdEnvQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return ['organisations', '/organisations/{id}/applications/{appId}/env', params, params2] as const
}

export function getOrganisationsIdApplicationsAppIdEnvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdEnvQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdEnvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdEnv<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdEnvQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdEnvMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/env', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdEnvMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdEnvMutationOptions<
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

export function getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/env/{envName}', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .env(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/env/{envName}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .env(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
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
    const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdExposedEnvQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/exposed_env',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdExposedEnvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdExposedEnvQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdExposedEnvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .exposed_env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdExposedEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['exposed_env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdExposedEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdExposedEnvQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdExposedEnvMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/exposed_env', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdExposedEnvMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdExposedEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .exposed_env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['exposed_env']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['exposed_env']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['exposed_env']['put']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdExposedEnvMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdInstancesQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/instances',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdInstancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdInstancesQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdInstancesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdInstances<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdInstancesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdApplicationsAppIdInstancesMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/instances', 'POST'] as const
}

export function getPostOrganisationsIdApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['post']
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
    const mutationDefaults = getPostOrganisationsIdApplicationsAppIdInstancesMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdInstancesMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/instances', 'DELETE'] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdInstancesMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
  >[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/instances/{instanceId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .instances(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdApplicationsAppIdTagsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/tags',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdTagsQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdTagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdTagsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/tags/{tag}', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .tags(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .tags(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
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
    const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdVhostsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdVhostsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdVhostsQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdVhostsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .vhosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdVhosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdVhostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdVhostsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.organisations>['applications']
    >['vhosts']['favourite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey>
  >({
    queryKey: getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .vhosts.favourite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdApplicationsAppIdVhostsFavourite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['vhosts']['favourite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .vhosts.favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['put']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .vhosts.favourite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['delete']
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
      getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .vhosts(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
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
    const mutationDefaults = getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .applications(params2)
        .vhosts(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['applications']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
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
    const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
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

export function getPutOrganisationsIdAvatarMutationKey() {
  return ['organisations', '/organisations/{id}/avatar', 'PUT'] as const
}

export function getPutOrganisationsIdAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).avatar.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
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
    const mutationDefaults = getPutOrganisationsIdAvatarMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOrganisationsIdConsumersQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/consumers', params] as const
}

export function getOrganisationsIdConsumersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['consumers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdConsumersQueryKey>
  >({
    queryKey: getOrganisationsIdConsumersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .consumers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdConsumers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdConsumersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['consumers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdConsumersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdConsumersMutationKey() {
  return ['organisations', '/organisations/{id}/consumers', 'POST'] as const
}

export function getPostOrganisationsIdConsumersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdConsumers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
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
    const mutationDefaults = getPostOrganisationsIdConsumersMutationOptions<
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

export function getOrganisationsIdConsumersKeyQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
) {
  return ['organisations', '/organisations/{id}/consumers/{key}', params, params2] as const
}

export function getOrganisationsIdConsumersKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdConsumersKeyQueryKey>
  >({
    queryKey: getOrganisationsIdConsumersKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .consumers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdConsumersKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdConsumersKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdConsumersKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdConsumersKeyMutationKey() {
  return ['organisations', '/organisations/{id}/consumers/{key}', 'PUT'] as const
}

export function getPutOrganisationsIdConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .consumers(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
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
    const mutationDefaults = getPutOrganisationsIdConsumersKeyMutationOptions<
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

export function getDeleteOrganisationsIdConsumersKeyMutationKey() {
  return ['organisations', '/organisations/{id}/consumers/{key}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .consumers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdConsumersKeyMutationOptions<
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

export function getOrganisationsIdConsumersKeySecretQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
) {
  return ['organisations', '/organisations/{id}/consumers/{key}/secret', params, params2] as const
}

export function getOrganisationsIdConsumersKeySecretQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdConsumersKeySecretQueryKey>
  >({
    queryKey: getOrganisationsIdConsumersKeySecretQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .consumers(params2)
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdConsumersKeySecret<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['consumers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdConsumersKeySecretQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdConsumersKeySecretQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdConsumptionsQueryKey(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations/{id}/consumptions', params, keyArgs] as const
}

export function getOrganisationsIdConsumptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdConsumptionsQueryKey>
  >({
    queryKey: getOrganisationsIdConsumptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .consumptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdConsumptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdConsumptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdConsumptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdCreditsQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/credits', params] as const
}

export function getOrganisationsIdCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdCreditsQueryKey>
  >({
    queryKey: getOrganisationsIdCreditsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdCreditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['credits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdCreditsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdDeploymentsQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/deployments', params] as const
}

export function getOrganisationsIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdDeploymentsQueryKey>
  >({
    queryKey: getOrganisationsIdDeploymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['deployments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdInstancesQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/instances', params] as const
}

export function getOrganisationsIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdInstancesQueryKey>
  >({
    queryKey: getOrganisationsIdInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdMembersQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/members', params] as const
}

export function getOrganisationsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdMembersQueryKey>
  >({
    queryKey: getOrganisationsIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdMembersMutationKey() {
  return ['organisations', '/organisations/{id}/members', 'POST'] as const
}

export function getPostOrganisationsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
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
    const mutationDefaults = getPostOrganisationsIdMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOrganisationsIdMembersUserIdMutationKey() {
  return ['organisations', '/organisations/{id}/members/{userId}', 'PUT'] as const
}

export function getPutOrganisationsIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['put']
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
    const mutationDefaults = getPutOrganisationsIdMembersUserIdMutationOptions<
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

export function getDeleteOrganisationsIdMembersUserIdMutationKey() {
  return ['organisations', '/organisations/{id}/members/{userId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdMembersUserIdMutationOptions<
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

export function getOrganisationsIdPaymentInfoQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payment-info', params] as const
}

export function getOrganisationsIdPaymentInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['payment-info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentInfoQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        ['payment-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payment-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdPaymentsBillingsQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/billings', params] as const
}

export function getOrganisationsIdPaymentsBillingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsBillingsQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsBillingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.billings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsBillings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsBillingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsBillingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdPaymentsBillingsMutationKey() {
  return ['organisations', '/organisations/{id}/payments/billings', 'POST'] as const
}

export function getPostOrganisationsIdPaymentsBillingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['billings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdPaymentsBillingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.billings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdPaymentsBillings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organisations>['payments']['billings']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['billings']['post']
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
    const mutationDefaults = getPostOrganisationsIdPaymentsBillingsMutationOptions<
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

export function getOrganisationsIdPaymentsBillingsUnpaidQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/billings/unpaid', params] as const
}

export function getOrganisationsIdPaymentsBillingsUnpaidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<
    ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsBillingsUnpaidQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsBillingsUnpaidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.billings.unpaid.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsBillingsUnpaid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsBillingsUnpaidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsBillingsUnpaidQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdPaymentsBillingsBidQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
) {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', params, params2] as const
}

export function getOrganisationsIdPaymentsBillingsBidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsBillingsBidQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsBillingsBidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.billings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsBillingsBid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsBillingsBidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsBillingsBidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdPaymentsBillingsBidMutationKey() {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', 'PUT'] as const
}

export function getPutOrganisationsIdPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.billings(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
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
    const mutationDefaults = getPutOrganisationsIdPaymentsBillingsBidMutationOptions<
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

export function getDeleteOrganisationsIdPaymentsBillingsBidMutationKey() {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.billings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['payments']['billings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdPaymentsBillingsBidMutationOptions<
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

export function getOrganisationsIdPaymentsFullpricePriceQueryKey(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0],
) {
  return [
    'organisations',
    '/organisations/{id}/payments/fullprice/{price}',
    params,
    params2,
  ] as const
}

export function getOrganisationsIdPaymentsFullpricePriceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsFullpricePriceQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsFullpricePriceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.fullprice(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsFullpricePrice<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsFullpricePriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsFullpricePriceQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOrganisationsIdPaymentsMethodsQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/methods', params] as const
}

export function getOrganisationsIdPaymentsMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsMethodsQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsMethodsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsMethodsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOrganisationsIdPaymentsMethodsMutationKey() {
  return ['organisations', '/organisations/{id}/payments/methods', 'POST'] as const
}

export function getPostOrganisationsIdPaymentsMethodsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['methods']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdPaymentsMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrganisationsIdPaymentsMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['post']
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
    const mutationDefaults = getPostOrganisationsIdPaymentsMethodsMutationOptions<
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

export function getOrganisationsIdPaymentsMethodsDefaultQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/methods/default', params] as const
}

export function getOrganisationsIdPaymentsMethodsDefaultQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<
    ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsMethodsDefaultQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsMethodsDefaultQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.methods.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsMethodsDefault<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsMethodsDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsMethodsDefaultQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdPaymentsMethodsDefaultMutationKey() {
  return ['organisations', '/organisations/{id}/payments/methods/default', 'PUT'] as const
}

export function getPutOrganisationsIdPaymentsMethodsDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdPaymentsMethodsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.methods.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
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
    const mutationDefaults = getPutOrganisationsIdPaymentsMethodsDefaultMutationOptions<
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

export function getDeleteOrganisationsIdPaymentsMethodsMIdMutationKey() {
  return ['organisations', '/organisations/{id}/payments/methods/{mId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdPaymentsMethodsMIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organisations>[0],
  params2: Parameters<ReturnType<typeof client.organisations>['payments']['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdPaymentsMethodsMIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.methods(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdPaymentsMethodsMId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  params2: () => Parameters<ReturnType<typeof client.organisations>['payments']['methods']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdPaymentsMethodsMIdMutationOptions<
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

export function getOrganisationsIdPaymentsMonthlyinvoiceQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/monthlyinvoice', params] as const
}

export function getOrganisationsIdPaymentsMonthlyinvoiceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<
    ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsMonthlyinvoiceQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsMonthlyinvoiceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.monthlyinvoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsMonthlyinvoice<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsMonthlyinvoiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsMonthlyinvoiceQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationKey() {
  return ['organisations', '/organisations/{id}/payments/monthlyinvoice/maxcredit', 'PUT'] as const
}

export function getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.monthlyinvoice.maxcredit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOrganisationsIdPaymentsMonthlyinvoiceMaxcredit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.organisations
                >['payments']['monthlyinvoice']['maxcredit']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.organisations
              >['payments']['monthlyinvoice']['maxcredit']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.organisations
              >['payments']['monthlyinvoice']['maxcredit']['put']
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
    const mutationDefaults = getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationOptions<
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

export function getOrganisationsIdPaymentsRecurringQueryKey(
  params: Parameters<typeof client.organisations>[0],
) {
  return ['organisations', '/organisations/{id}/payments/recurring', params] as const
}

export function getOrganisationsIdPaymentsRecurringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations>[0],
  options?: Parameters<ReturnType<typeof client.organisations>['payments']['recurring']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsIdPaymentsRecurringQueryKey>
  >({
    queryKey: getOrganisationsIdPaymentsRecurringQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.recurring.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrganisationsIdPaymentsRecurring<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganisationsIdPaymentsRecurringQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['recurring']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganisationsIdPaymentsRecurringQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOrganisationsIdPaymentsRecurringMutationKey() {
  return ['organisations', '/organisations/{id}/payments/recurring', 'DELETE'] as const
}

export function getDeleteOrganisationsIdPaymentsRecurringMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organisations>['payments']['recurring']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['recurring']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdPaymentsRecurringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(params)
        .payments.recurring.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOrganisationsIdPaymentsRecurring<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organisations>['payments']['recurring']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['recurring']['delete']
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
    const mutationDefaults = getDeleteOrganisationsIdPaymentsRecurringMutationOptions<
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

export function getPasswordForgottenQueryKey() {
  return ['password_forgotten', '/password_forgotten'] as const
}

export function getPasswordForgottenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.password_forgotten.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.get>>['error'], null>,
>(options?: Parameters<typeof client.password_forgotten.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.password_forgotten.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPasswordForgottenQueryKey>
  >({
    queryKey: getPasswordForgottenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.password_forgotten.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPasswordForgotten<
  TData = Extract<
    Awaited<ReturnType<typeof client.password_forgotten.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.password_forgotten.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPasswordForgottenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.password_forgotten.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPasswordForgottenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPasswordForgottenMutationKey() {
  return ['password_forgotten', '/password_forgotten', 'POST'] as const
}

export function getPostPasswordForgottenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.password_forgotten.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.password_forgotten.post>[0]
      options?: Parameters<typeof client.password_forgotten.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordForgottenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_forgotten.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPasswordForgotten<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.password_forgotten.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.password_forgotten.post>[0]
            options?: Parameters<typeof client.password_forgotten.post>[1]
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
    const mutationDefaults = getPostPasswordForgottenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPasswordForgottenKeyQueryKey(
  params: Parameters<typeof client.password_forgotten>[0],
) {
  return ['password_forgotten', '/password_forgotten/{key}', params] as const
}

export function getPasswordForgottenKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.password_forgotten>[0],
  options?: Parameters<ReturnType<typeof client.password_forgotten>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPasswordForgottenKeyQueryKey>
  >({
    queryKey: getPasswordForgottenKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .password_forgotten(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPasswordForgottenKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.password_forgotten>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPasswordForgottenKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.password_forgotten>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPasswordForgottenKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPasswordForgottenKeyMutationKey() {
  return ['password_forgotten', '/password_forgotten/{key}', 'POST'] as const
}

export function getPostPasswordForgottenKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.password_forgotten>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
      options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordForgottenKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_forgotten(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPasswordForgottenKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.password_forgotten>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
            options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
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
    const mutationDefaults = getPostPasswordForgottenKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentsAssetsPayButtonTokenButtonPngQueryKey(
  params: Parameters<typeof client.payments.assets.pay_button>[0],
) {
  return ['payments', '/payments/assets/pay_button/{token}/button.png', params] as const
}

export function getPaymentsAssetsPayButtonTokenButtonPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.assets.pay_button>[0],
  options?: Parameters<
    ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsAssetsPayButtonTokenButtonPngQueryKey>
  >({
    queryKey: getPaymentsAssetsPayButtonTokenButtonPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.assets
        .pay_button(params)
        ['button.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsAssetsPayButtonTokenButtonPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payments.assets.pay_button>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsAssetsPayButtonTokenButtonPngQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentsAssetsPayButtonTokenButtonPngQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPaymentsCouponsNameQueryKey(
  params: Parameters<typeof client.payments.coupons>[0],
) {
  return ['payments', '/payments/coupons/{name}', params] as const
}

export function getPaymentsCouponsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.coupons>[0],
  options?: Parameters<ReturnType<typeof client.payments.coupons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsCouponsNameQueryKey>
  >({
    queryKey: getPaymentsCouponsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments
        .coupons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsCouponsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payments.coupons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsCouponsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.coupons>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentsCouponsNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPaymentsProvidersQueryKey() {
  return ['payments', '/payments/providers'] as const
}

export function getPaymentsProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.payments.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.payments.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payments.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsProvidersQueryKey>
  >({
    queryKey: getPaymentsProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.payments.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPaymentsTokensStripeQueryKey() {
  return ['payments', '/payments/tokens/stripe'] as const
}

export function getPaymentsTokensStripeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>['error'], null>,
>(options?: Parameters<typeof client.payments.tokens.stripe.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsTokensStripeQueryKey>
  >({
    queryKey: getPaymentsTokensStripeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.tokens.stripe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsTokensStripe<
  TData = Extract<
    Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsTokensStripeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.tokens.stripe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsTokensStripeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPaymentsBidEndStripeMutationKey() {
  return ['payments', '/payments/{bid}/end/stripe', 'POST'] as const
}

export function getPostPaymentsBidEndStripeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsBidEndStripeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments(params).end.stripe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentsBidEndStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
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
    const mutationDefaults = getPostPaymentsBidEndStripeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProductsAddonprovidersQueryKey() {
  return ['products', '/products/addonproviders'] as const
}

export function getProductsAddonprovidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.addonproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.addonproviders.get>>['error'], null>,
>(options?: Parameters<typeof client.products.addonproviders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.products.addonproviders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsAddonprovidersQueryKey>
  >({
    queryKey: getProductsAddonprovidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.addonproviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsAddonproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.addonproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.addonproviders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.addonproviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsAddonprovidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.addonproviders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsAddonprovidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsAddonprovidersProviderIdQueryKey(
  params: Parameters<typeof client.products.addonproviders>[0],
) {
  return ['products', '/products/addonproviders/{provider_id}', params] as const
}

export function getProductsAddonprovidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.addonproviders>[0],
  options?: Parameters<ReturnType<typeof client.products.addonproviders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsAddonprovidersProviderIdQueryKey>
  >({
    queryKey: getProductsAddonprovidersProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .addonproviders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsAddonprovidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.addonproviders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsAddonprovidersProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsAddonprovidersProviderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProductsAddonprovidersProviderIdVersionsQueryKey(
  params: Parameters<typeof client.products.addonproviders>[0],
) {
  return ['products', '/products/addonproviders/{provider_id}/versions', params] as const
}

export function getProductsAddonprovidersProviderIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.addonproviders>[0],
  options?: Parameters<ReturnType<typeof client.products.addonproviders>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsAddonprovidersProviderIdVersionsQueryKey>
  >({
    queryKey: getProductsAddonprovidersProviderIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .addonproviders(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsAddonprovidersProviderIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.addonproviders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsAddonprovidersProviderIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsAddonprovidersProviderIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProductsCountriesQueryKey() {
  return ['products', '/products/countries'] as const
}

export function getProductsCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.products.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsCountriesQueryKey>
  >({
    queryKey: getProductsCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.countries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsCountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsCountrycodesQueryKey() {
  return ['products', '/products/countrycodes'] as const
}

export function getProductsCountrycodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.countrycodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.countrycodes.get>>['error'], null>,
>(options?: Parameters<typeof client.products.countrycodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.countrycodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsCountrycodesQueryKey>
  >({
    queryKey: getProductsCountrycodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.countrycodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsCountrycodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.countrycodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.countrycodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.countrycodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsCountrycodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.countrycodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsCountrycodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsInstancesQueryKey(
  options?: Parameters<typeof client.products.instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/instances', keyArgs] as const
}

export function getProductsInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.instances.get>>['error'], null>,
>(options?: Parameters<typeof client.products.instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsInstancesQueryKey>
  >({
    queryKey: getProductsInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.instances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.instances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.instances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsMfaKindsQueryKey() {
  return ['products', '/products/mfa_kinds'] as const
}

export function getProductsMfaKindsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.mfa_kinds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>['error'], null>,
>(options?: Parameters<typeof client.products.mfa_kinds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsMfaKindsQueryKey>
  >({
    queryKey: getProductsMfaKindsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.mfa_kinds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsMfaKinds<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.mfa_kinds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.mfa_kinds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsMfaKindsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.mfa_kinds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsMfaKindsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsPackagesQueryKey(
  options?: Parameters<typeof client.products.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/packages', keyArgs] as const
}

export function getProductsPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.packages.get>>['error'], null>,
>(options?: Parameters<typeof client.products.packages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.packages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsPackagesQueryKey>
  >({
    queryKey: getProductsPackagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.packages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.packages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsPackagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.packages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsPackagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsPricesQueryKey() {
  return ['products', '/products/prices'] as const
}

export function getProductsPricesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.prices.get>>['error'], null>,
>(options?: Parameters<typeof client.products.prices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsPricesQueryKey>
  >({
    queryKey: getProductsPricesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.prices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsPrices<
  TData = Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.prices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsPricesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.prices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsPricesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsZonesQueryKey() {
  return ['products', '/products/zones'] as const
}

export function getProductsZonesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.zones.get>>['error'], null>,
>(options?: Parameters<typeof client.products.zones.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsZonesQueryKey>
  >({
    queryKey: getProductsZonesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.zones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsZones<
  TData = Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.zones.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsZonesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.zones.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsZonesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfQueryKey() {
  return ['self', '/self'] as const
}

export function getSelfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.get>>['error'], null>,
>(options?: Parameters<typeof client.self.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfQueryKey>
  >({
    queryKey: getSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelf<
  TData = Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfMutationKey() {
  return ['self', '/self', 'PUT'] as const
}

export function getPutSelfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.put>[0]
      options?: Parameters<typeof client.self.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.put>[0]
            options?: Parameters<typeof client.self.put>[1]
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
    const mutationDefaults = getPutSelfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfMutationKey() {
  return ['self', '/self', 'DELETE'] as const
}

export function getDeleteSelfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.delete>[0]
      options?: Parameters<typeof client.self.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.self.delete>[0]
            options?: Parameters<typeof client.self.delete>[1]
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
    const mutationDefaults = getDeleteSelfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfAddonsQueryKey() {
  return ['self', '/self/addons'] as const
}

export function getSelfAddonsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.get>>['error'], null>,
>(options?: Parameters<typeof client.self.addons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfAddonsQueryKey>
  >({
    queryKey: getSelfAddonsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfAddons<
  TData = Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.addons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfAddonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfAddonsMutationKey() {
  return ['self', '/self/addons', 'POST'] as const
}

export function getPostSelfAddonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.addons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.addons.post>[0]
      options?: Parameters<typeof client.self.addons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.addons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.addons.post>[0]
            options?: Parameters<typeof client.self.addons.post>[1]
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
    const mutationDefaults = getPostSelfAddonsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSelfAddonsPreordersMutationKey() {
  return ['self', '/self/addons/preorders', 'POST'] as const
}

export function getPostSelfAddonsPreordersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.preorders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.addons.preorders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.addons.preorders.post>[0]
      options?: Parameters<typeof client.self.addons.preorders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfAddonsPreordersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons.preorders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfAddonsPreorders<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.preorders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.addons.preorders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.self.addons.preorders.post>[0]
            options?: Parameters<typeof client.self.addons.preorders.post>[1]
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
    const mutationDefaults = getPostSelfAddonsPreordersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfAddonsAddonIdQueryKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}', params] as const
}

export function getSelfAddonsAddonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: Parameters<ReturnType<typeof client.self.addons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfAddonsAddonIdQueryKey>
  >({
    queryKey: getSelfAddonsAddonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .addons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfAddonsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfAddonsAddonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfAddonsAddonIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfAddonsAddonIdMutationKey() {
  return ['self', '/self/addons/{addonId}', 'PUT'] as const
}

export function getPutSelfAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.addons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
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
    const mutationDefaults = getPutSelfAddonsAddonIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfAddonsAddonIdMutationKey() {
  return ['self', '/self/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteSelfAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.addons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfAddonsAddonIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfAddonsAddonIdApplicationsQueryKey(
  params: Parameters<typeof client.self.addons>[0],
) {
  return ['self', '/self/addons/{addonId}/applications', params] as const
}

export function getSelfAddonsAddonIdApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: Parameters<ReturnType<typeof client.self.addons>['applications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfAddonsAddonIdApplicationsQueryKey>
  >({
    queryKey: getSelfAddonsAddonIdApplicationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .addons(params)
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfAddonsAddonIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfAddonsAddonIdApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['applications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfAddonsAddonIdApplicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfAddonsAddonIdEnvQueryKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}/env', params] as const
}

export function getSelfAddonsAddonIdEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: Parameters<ReturnType<typeof client.self.addons>['env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfAddonsAddonIdEnvQueryKey>
  >({
    queryKey: getSelfAddonsAddonIdEnvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .addons(params)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfAddonsAddonIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfAddonsAddonIdEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['env']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfAddonsAddonIdEnvQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfAddonsAddonIdPlanMutationKey() {
  return ['self', '/self/addons/{addonId}/plan', 'PUT'] as const
}

export function getPutSelfAddonsAddonIdPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.addons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAddonsAddonIdPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(params).plan.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfAddonsAddonIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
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
    const mutationDefaults = getPutSelfAddonsAddonIdPlanMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfAddonsAddonIdSsoQueryKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}/sso', params] as const
}

export function getSelfAddonsAddonIdSsoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: Parameters<ReturnType<typeof client.self.addons>['sso']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfAddonsAddonIdSsoQueryKey>
  >({
    queryKey: getSelfAddonsAddonIdSsoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .addons(params)
        .sso.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfAddonsAddonIdSso<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfAddonsAddonIdSsoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['sso']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfAddonsAddonIdSsoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfAddonsAddonIdTagsQueryKey(params: Parameters<typeof client.self.addons>[0]) {
  return ['self', '/self/addons/{addonId}/tags', params] as const
}

export function getSelfAddonsAddonIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.addons>[0],
  options?: Parameters<ReturnType<typeof client.self.addons>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfAddonsAddonIdTagsQueryKey>
  >({
    queryKey: getSelfAddonsAddonIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .addons(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfAddonsAddonIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfAddonsAddonIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfAddonsAddonIdTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfAddonsAddonIdTagsTagMutationKey() {
  return ['self', '/self/addons/{addonId}/tags/{tag}', 'PUT'] as const
}

export function getPutSelfAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.addons>[0],
  params2: Parameters<ReturnType<typeof client.self.addons>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(params).tags(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  params2: () => Parameters<ReturnType<typeof client.self.addons>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']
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
    const mutationDefaults = getPutSelfAddonsAddonIdTagsTagMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfAddonsAddonIdTagsTagMutationKey() {
  return ['self', '/self/addons/{addonId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteSelfAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.addons>[0],
  params2: Parameters<ReturnType<typeof client.self.addons>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.addons>[0],
  params2: () => Parameters<ReturnType<typeof client.self.addons>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']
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
    const mutationDefaults = getDeleteSelfAddonsAddonIdTagsTagMutationOptions<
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

export function getSelfApplicationsQueryKey() {
  return ['self', '/self/applications'] as const
}

export function getSelfApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.get>>['error'], null>,
>(options?: Parameters<typeof client.self.applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsQueryKey>
  >({
    queryKey: getSelfApplicationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfApplicationsMutationKey() {
  return ['self', '/self/applications', 'POST'] as const
}

export function getPostSelfApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.applications.post>[0]
      options?: Parameters<typeof client.self.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.applications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.self.applications.post>[0]
            options?: Parameters<typeof client.self.applications.post>[1]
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
    const mutationDefaults = getPostSelfApplicationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}', params] as const
}

export function getSelfApplicationsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdMutationKey() {
  return ['self', '/self/applications/{appId}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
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
    const mutationDefaults = getPutSelfApplicationsAppIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfApplicationsAppIdMutationKey() {
  return ['self', '/self/applications/{appId}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdAddonsQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/addons', params] as const
}

export function getSelfApplicationsAppIdAddonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['addons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdAddonsQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdAddonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdAddonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSelfApplicationsAppIdAddonsMutationKey() {
  return ['self', '/self/applications/{appId}/addons', 'POST'] as const
}

export function getPostSelfApplicationsAppIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfApplicationsAppIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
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
    const mutationDefaults = getPostSelfApplicationsAppIdAddonsMutationOptions<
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

export function getSelfApplicationsAppIdAddonsEnvQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/addons/env', params] as const
}

export function getSelfApplicationsAppIdAddonsEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['addons']['env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdAddonsEnvQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdAddonsEnvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .addons.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdAddonsEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdAddonsEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['env']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdAddonsEnvQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteSelfApplicationsAppIdAddonsAddonIdMutationKey() {
  return ['self', '/self/applications/{appId}/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['addons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .addons(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdAddonsAddonIdMutationOptions<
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

export function getPutSelfApplicationsAppIdBranchMutationKey() {
  return ['self', '/self/applications/{appId}/branch', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdBranchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).branch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdBranch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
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
    const mutationDefaults = getPutSelfApplicationsAppIdBranchMutationOptions<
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

export function getSelfApplicationsAppIdBranchesQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/branches', params] as const
}

export function getSelfApplicationsAppIdBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdBranchesQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdBranchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdBranchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['branches']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdBranchesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdBuildflavorMutationKey() {
  return ['self', '/self/applications/{appId}/buildflavor', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdBuildflavorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdBuildflavorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).buildflavor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdBuildflavor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['buildflavor']['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdBuildflavorMutationOptions<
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

export function getSelfApplicationsAppIdDependenciesQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/dependencies', params] as const
}

export function getSelfApplicationsAppIdDependenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['dependencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdDependenciesQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdDependenciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdDependenciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['dependencies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdDependenciesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdDependenciesEnvQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/dependencies/env', params] as const
}

export function getSelfApplicationsAppIdDependenciesEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.self.applications>['dependencies']['env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdDependenciesEnvQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdDependenciesEnvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .dependencies.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdDependenciesEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdDependenciesEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.self.applications>['dependencies']['env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdDependenciesEnvQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return ['self', '/self/applications/{appId}/dependencies/{dependencyId}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .dependencies(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return ['self', '/self/applications/{appId}/dependencies/{dependencyId}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .dependencies(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getSelfApplicationsAppIdDependentsQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/dependents', params] as const
}

export function getSelfApplicationsAppIdDependentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['dependents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdDependentsQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdDependentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdDependents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdDependentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['dependents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdDependentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdDeploymentsQueryKey(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/applications/{appId}/deployments', params, keyArgs] as const
}

export function getSelfApplicationsAppIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdDeploymentsQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
) {
  return ['self', '/self/applications/{appId}/deployments/{deploymentId}', params, params2] as const
}

export function getSelfApplicationsAppIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey() {
  return [
    'self',
    '/self/applications/{appId}/deployments/{deploymentId}/instances',
    'DELETE',
  ] as const
}

export function getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.self.applications>['deployments']
          >['instances']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .deployments(params2)
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.self.applications>['deployments']
                >['instances']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.self.applications>['deployments']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.self.applications>['deployments']
              >['instances']['delete']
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
      getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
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

export function getSelfApplicationsAppIdEnvQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/env', params] as const
}

export function getSelfApplicationsAppIdEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdEnvQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdEnvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['env']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdEnvQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdEnvMutationKey() {
  return ['self', '/self/applications/{appId}/env', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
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
    const mutationDefaults = getPutSelfApplicationsAppIdEnvMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdEnvEnvNameMutationKey() {
  return ['self', '/self/applications/{appId}/env/{envName}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).env(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['env']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getDeleteSelfApplicationsAppIdEnvEnvNameMutationKey() {
  return ['self', '/self/applications/{appId}/env/{envName}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .env(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['env']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getSelfApplicationsAppIdExposedEnvQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/exposed_env', params] as const
}

export function getSelfApplicationsAppIdExposedEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdExposedEnvQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdExposedEnvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .exposed_env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdExposedEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdExposedEnvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdExposedEnvQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdExposedEnvMutationKey() {
  return ['self', '/self/applications/{appId}/exposed_env', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdExposedEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdExposedEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).exposed_env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['exposed_env']['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdExposedEnvMutationOptions<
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

export function getSelfApplicationsAppIdInstancesQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/instances', params] as const
}

export function getSelfApplicationsAppIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdInstancesQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSelfApplicationsAppIdInstancesMutationKey() {
  return ['self', '/self/applications/{appId}/instances', 'POST'] as const
}

export function getPostSelfApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['instances']['post']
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
    const mutationDefaults = getPostSelfApplicationsAppIdInstancesMutationOptions<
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

export function getDeleteSelfApplicationsAppIdInstancesMutationKey() {
  return ['self', '/self/applications/{appId}/instances', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(params).instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['instances']['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdInstancesMutationOptions<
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

export function getSelfApplicationsAppIdInstancesInstanceIdQueryKey(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['instances']>[0],
) {
  return ['self', '/self/applications/{appId}/instances/{instanceId}', params, params2] as const
}

export function getSelfApplicationsAppIdInstancesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdInstancesInstanceIdQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdInstancesInstanceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .instances(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdInstancesInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdInstancesInstanceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdTagsQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/tags', params] as const
}

export function getSelfApplicationsAppIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdTagsQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdTagsTagMutationKey() {
  return ['self', '/self/applications/{appId}/tags/{tag}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .tags(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdTagsTagMutationOptions<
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

export function getDeleteSelfApplicationsAppIdTagsTagMutationKey() {
  return ['self', '/self/applications/{appId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .tags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdTagsTagMutationOptions<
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

export function getSelfApplicationsAppIdVhostsQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/vhosts', params] as const
}

export function getSelfApplicationsAppIdVhostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<ReturnType<typeof client.self.applications>['vhosts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdVhostsQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdVhostsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .vhosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdVhosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdVhostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['vhosts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdVhostsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfApplicationsAppIdVhostsFavouriteQueryKey(
  params: Parameters<typeof client.self.applications>[0],
) {
  return ['self', '/self/applications/{appId}/vhosts/favourite', params] as const
}

export function getSelfApplicationsAppIdVhostsFavouriteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfApplicationsAppIdVhostsFavouriteQueryKey>
  >({
    queryKey: getSelfApplicationsAppIdVhostsFavouriteQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .applications(params)
        .vhosts.favourite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfApplicationsAppIdVhostsFavourite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfApplicationsAppIdVhostsFavouriteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfApplicationsAppIdVhostsFavouriteQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfApplicationsAppIdVhostsFavouriteMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/favourite', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .vhosts.favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getDeleteSelfApplicationsAppIdVhostsFavouriteMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/favourite', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .vhosts.favourite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getPutSelfApplicationsAppIdVhostsDomainMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/{domain}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .vhosts(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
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
    const mutationDefaults = getPutSelfApplicationsAppIdVhostsDomainMutationOptions<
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

export function getDeleteSelfApplicationsAppIdVhostsDomainMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/{domain}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.self.applications>[0],
  params2: Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(params)
        .vhosts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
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
    const mutationDefaults = getDeleteSelfApplicationsAppIdVhostsDomainMutationOptions<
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

export function getPutSelfAvatarMutationKey() {
  return ['self', '/self/avatar', 'PUT'] as const
}

export function getPutSelfAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.avatar.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.avatar.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.avatar.put>[0]
      options?: Parameters<typeof client.self.avatar.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.avatar.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.self.avatar.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.avatar.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.avatar.put>[0]
            options?: Parameters<typeof client.self.avatar.put>[1]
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
    const mutationDefaults = getPutSelfAvatarMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSelfChangePasswordMutationKey() {
  return ['self', '/self/change_password', 'PUT'] as const
}

export function getPutSelfChangePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.change_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.change_password.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.change_password.put>[0]
      options?: Parameters<typeof client.self.change_password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.change_password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfChangePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.self.change_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.change_password.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.change_password.put>[0]
            options?: Parameters<typeof client.self.change_password.put>[1]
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
    const mutationDefaults = getPutSelfChangePasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfCliTokensQueryKey(
  options?: Parameters<typeof client.self.cli_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/cli_tokens', keyArgs] as const
}

export function getSelfCliTokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.cli_tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.self.cli_tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfCliTokensQueryKey>
  >({
    queryKey: getSelfCliTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.cli_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfCliTokens<
  TData = Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.cli_tokens.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfCliTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.cli_tokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfCliTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfConfirmationEmailQueryKey() {
  return ['self', '/self/confirmation_email'] as const
}

export function getSelfConfirmationEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.confirmation_email.get>>['error'], null>,
>(options?: Parameters<typeof client.self.confirmation_email.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfConfirmationEmailQueryKey>
  >({
    queryKey: getSelfConfirmationEmailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.confirmation_email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfConfirmationEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.confirmation_email.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfConfirmationEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.confirmation_email.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfConfirmationEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfConsumersQueryKey() {
  return ['self', '/self/consumers'] as const
}

export function getSelfConsumersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.get>>['error'], null>,
>(options?: Parameters<typeof client.self.consumers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfConsumersQueryKey>
  >({
    queryKey: getSelfConsumersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.consumers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfConsumers<
  TData = Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfConsumersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.consumers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfConsumersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfConsumersMutationKey() {
  return ['self', '/self/consumers', 'POST'] as const
}

export function getPostSelfConsumersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.consumers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.consumers.post>[0]
      options?: Parameters<typeof client.self.consumers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.consumers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.consumers.post>[0]
            options?: Parameters<typeof client.self.consumers.post>[1]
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
    const mutationDefaults = getPostSelfConsumersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfConsumersKeyQueryKey(params: Parameters<typeof client.self.consumers>[0]) {
  return ['self', '/self/consumers/{key}', params] as const
}

export function getSelfConsumersKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: Parameters<ReturnType<typeof client.self.consumers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfConsumersKeyQueryKey>
  >({
    queryKey: getSelfConsumersKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .consumers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfConsumersKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.consumers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfConsumersKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.consumers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfConsumersKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfConsumersKeyMutationKey() {
  return ['self', '/self/consumers/{key}', 'PUT'] as const
}

export function getPutSelfConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.consumers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.consumers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.consumers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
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
    const mutationDefaults = getPutSelfConsumersKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfConsumersKeyMutationKey() {
  return ['self', '/self/consumers/{key}', 'DELETE'] as const
}

export function getDeleteSelfConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.consumers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.consumers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.consumers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfConsumersKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfConsumersKeySecretQueryKey(
  params: Parameters<typeof client.self.consumers>[0],
) {
  return ['self', '/self/consumers/{key}/secret', params] as const
}

export function getSelfConsumersKeySecretQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.consumers>[0],
  options?: Parameters<ReturnType<typeof client.self.consumers>['secret']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfConsumersKeySecretQueryKey>
  >({
    queryKey: getSelfConsumersKeySecretQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .consumers(params)
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfConsumersKeySecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.consumers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfConsumersKeySecretQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.consumers>['secret']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfConsumersKeySecretQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfConsumptionsQueryKey(
  options?: Parameters<typeof client.self.consumptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/consumptions', keyArgs] as const
}

export function getSelfConsumptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.consumptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumptions.get>>['error'], null>,
>(options?: Parameters<typeof client.self.consumptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.consumptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfConsumptionsQueryKey>
  >({
    queryKey: getSelfConsumptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.consumptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfConsumptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.consumptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.consumptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfConsumptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.consumptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfConsumptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfCreditsQueryKey() {
  return ['self', '/self/credits'] as const
}

export function getSelfCreditsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.credits.get>>['error'], null>,
>(options?: Parameters<typeof client.self.credits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfCreditsQueryKey>
  >({
    queryKey: getSelfCreditsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.credits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfCredits<
  TData = Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.credits.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfCreditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.credits.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfCreditsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfEmailsQueryKey() {
  return ['self', '/self/emails'] as const
}

export function getSelfEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.self.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfEmailsQueryKey>
  >({
    queryKey: getSelfEmailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfEmails<
  TData = Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.emails.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfEmailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.emails.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfEmailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfEmailsEmailMutationKey() {
  return ['self', '/self/emails/{email}', 'PUT'] as const
}

export function getPutSelfEmailsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfEmailsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.emails(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.emails>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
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
    const mutationDefaults = getPutSelfEmailsEmailMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfEmailsEmailMutationKey() {
  return ['self', '/self/emails/{email}', 'DELETE'] as const
}

export function getDeleteSelfEmailsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfEmailsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.emails(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.emails>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfEmailsEmailMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfIdQueryKey() {
  return ['self', '/self/id'] as const
}

export function getSelfIdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.id.get>>['error'], null>,
>(options?: Parameters<typeof client.self.id.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfIdQueryKey>
  >({
    queryKey: getSelfIdQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.id.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfId<
  TData = Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.id.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.id.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfIdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfInstancesQueryKey() {
  return ['self', '/self/instances'] as const
}

export function getSelfInstancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.instances.get>>['error'], null>,
>(options?: Parameters<typeof client.self.instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfInstancesQueryKey>
  >({
    queryKey: getSelfInstancesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfInstances<
  TData = Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.instances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.instances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfKeysQueryKey() {
  return ['self', '/self/keys'] as const
}

export function getSelfKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.self.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfKeysQueryKey>
  >({
    queryKey: getSelfKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfKeys<
  TData = Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfKeysKeyMutationKey() {
  return ['self', '/self/keys/{key}', 'PUT'] as const
}

export function getPutSelfKeysKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfKeysKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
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
    const mutationDefaults = getPutSelfKeysKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfKeysKeyMutationKey() {
  return ['self', '/self/keys/{key}', 'DELETE'] as const
}

export function getDeleteSelfKeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfKeysKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSelfMfaKindMutationKey() {
  return ['self', '/self/mfa/{kind}', 'PUT'] as const
}

export function getPutSelfMfaKindMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.mfa>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfMfaKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfMfaKind<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.mfa>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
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
    const mutationDefaults = getPutSelfMfaKindMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSelfMfaKindMutationKey() {
  return ['self', '/self/mfa/{kind}', 'POST'] as const
}

export function getPostSelfMfaKindMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.mfa>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfMfaKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfMfaKind<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.mfa>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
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
    const mutationDefaults = getPostSelfMfaKindMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfMfaKindMutationKey() {
  return ['self', '/self/mfa/{kind}', 'DELETE'] as const
}

export function getDeleteSelfMfaKindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.mfa>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfMfaKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfMfaKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.mfa>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfMfaKindMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfMfaKindBackupcodesQueryKey(params: Parameters<typeof client.self.mfa>[0]) {
  return ['self', '/self/mfa/{kind}/backupcodes', params] as const
}

export function getSelfMfaKindBackupcodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.mfa>[0],
  options?: Parameters<ReturnType<typeof client.self.mfa>['backupcodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfMfaKindBackupcodesQueryKey>
  >({
    queryKey: getSelfMfaKindBackupcodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self
        .mfa(params)
        .backupcodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfMfaKindBackupcodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.mfa>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfMfaKindBackupcodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.mfa>['backupcodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfMfaKindBackupcodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSelfMfaKindConfirmationMutationKey() {
  return ['self', '/self/mfa/{kind}/confirmation', 'POST'] as const
}

export function getPostSelfMfaKindConfirmationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.mfa>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfMfaKindConfirmationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(params).confirmation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfMfaKindConfirmation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.mfa>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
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
    const mutationDefaults = getPostSelfMfaKindConfirmationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfPaymentInfoQueryKey() {
  return ['self', '/self/payment-info'] as const
}

export function getSelfPaymentInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.self)['payment-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentInfoQueryKey>
  >({
    queryKey: getSelfPaymentInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self['payment-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.self)['payment-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfPaymentsBillingsQueryKey() {
  return ['self', '/self/payments/billings'] as const
}

export function getSelfPaymentsBillingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.billings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.get>>['error'], null>,
>(options?: Parameters<typeof client.self.payments.billings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.payments.billings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsBillingsQueryKey>
  >({
    queryKey: getSelfPaymentsBillingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments.billings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsBillings<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.billings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.billings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsBillingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.billings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentsBillingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfPaymentsBillingsMutationKey() {
  return ['self', '/self/payments/billings', 'POST'] as const
}

export function getPostSelfPaymentsBillingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.billings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.billings.post>[0]
      options?: Parameters<typeof client.self.payments.billings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfPaymentsBillingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.billings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfPaymentsBillings<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.billings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.billings.post>[0]
            options?: Parameters<typeof client.self.payments.billings.post>[1]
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
    const mutationDefaults = getPostSelfPaymentsBillingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfPaymentsBillingsBidQueryKey(
  params: Parameters<typeof client.self.payments.billings>[0],
) {
  return ['self', '/self/payments/billings/{bid}', params] as const
}

export function getSelfPaymentsBillingsBidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.billings>[0],
  options?: Parameters<ReturnType<typeof client.self.payments.billings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsBillingsBidQueryKey>
  >({
    queryKey: getSelfPaymentsBillingsBidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments
        .billings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsBillingsBid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.payments.billings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsBillingsBidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.payments.billings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfPaymentsBillingsBidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSelfPaymentsBillingsBidMutationKey() {
  return ['self', '/self/payments/billings/{bid}', 'PUT'] as const
}

export function getPutSelfPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.payments.billings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.billings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.payments.billings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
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
    const mutationDefaults = getPutSelfPaymentsBillingsBidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfPaymentsBillingsBidMutationKey() {
  return ['self', '/self/payments/billings/{bid}', 'DELETE'] as const
}

export function getDeleteSelfPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.payments.billings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.billings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.payments.billings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfPaymentsBillingsBidMutationOptions<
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

export function getSelfPaymentsFullpricePriceQueryKey(
  params: Parameters<typeof client.self.payments.fullprice>[0],
) {
  return ['self', '/self/payments/fullprice/{price}', params] as const
}

export function getSelfPaymentsFullpricePriceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.self.payments.fullprice>[0],
  options?: Parameters<ReturnType<typeof client.self.payments.fullprice>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsFullpricePriceQueryKey>
  >({
    queryKey: getSelfPaymentsFullpricePriceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments
        .fullprice(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsFullpricePrice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.self.payments.fullprice>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsFullpricePriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.payments.fullprice>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfPaymentsFullpricePriceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfPaymentsMethodsQueryKey() {
  return ['self', '/self/payments/methods'] as const
}

export function getSelfPaymentsMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.get>>['error'], null>,
>(options?: Parameters<typeof client.self.payments.methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.payments.methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsMethodsQueryKey>
  >({
    queryKey: getSelfPaymentsMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.methods.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentsMethodsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfPaymentsMethodsMutationKey() {
  return ['self', '/self/payments/methods', 'POST'] as const
}

export function getPostSelfPaymentsMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.payments.methods.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.methods.post>[0]
      options?: Parameters<typeof client.self.payments.methods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfPaymentsMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfPaymentsMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.methods.post>[0]
            options?: Parameters<typeof client.self.payments.methods.post>[1]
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
    const mutationDefaults = getPostSelfPaymentsMethodsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfPaymentsMethodsDefaultQueryKey() {
  return ['self', '/self/payments/methods/default'] as const
}

export function getSelfPaymentsMethodsDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.self.payments.methods.default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsMethodsDefaultQueryKey>
  >({
    queryKey: getSelfPaymentsMethodsDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments.methods.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsMethodsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsMethodsDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.methods.default.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentsMethodsDefaultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfPaymentsMethodsDefaultMutationKey() {
  return ['self', '/self/payments/methods/default', 'PUT'] as const
}

export function getPutSelfPaymentsMethodsDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.methods.default.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.methods.default.put>[0]
      options?: Parameters<typeof client.self.payments.methods.default.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfPaymentsMethodsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.methods.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.default.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.methods.default.put>[0]
            options?: Parameters<typeof client.self.payments.methods.default.put>[1]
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
    const mutationDefaults = getPutSelfPaymentsMethodsDefaultMutationOptions<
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

export function getDeleteSelfPaymentsMethodsMIdMutationKey() {
  return ['self', '/self/payments/methods/{mId}', 'DELETE'] as const
}

export function getDeleteSelfPaymentsMethodsMIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.payments.methods>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfPaymentsMethodsMIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.methods(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfPaymentsMethodsMId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.payments.methods>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfPaymentsMethodsMIdMutationOptions<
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

export function getSelfPaymentsMonthlyinvoiceQueryKey() {
  return ['self', '/self/payments/monthlyinvoice'] as const
}

export function getSelfPaymentsMonthlyinvoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.self.payments.monthlyinvoice.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsMonthlyinvoiceQueryKey>
  >({
    queryKey: getSelfPaymentsMonthlyinvoiceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments.monthlyinvoice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsMonthlyinvoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsMonthlyinvoiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.monthlyinvoice.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentsMonthlyinvoiceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationKey() {
  return ['self', '/self/payments/monthlyinvoice/maxcredit', 'PUT'] as const
}

export function getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
      options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.monthlyinvoice.maxcredit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSelfPaymentsMonthlyinvoiceMaxcredit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
            options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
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
    const mutationDefaults = getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationOptions<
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

export function getSelfPaymentsRecurringQueryKey() {
  return ['self', '/self/payments/recurring'] as const
}

export function getSelfPaymentsRecurringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.recurring.get>>['error'], null>,
>(options?: Parameters<typeof client.self.payments.recurring.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsRecurringQueryKey>
  >({
    queryKey: getSelfPaymentsRecurringQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments.recurring.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsRecurring<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.recurring.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsRecurringQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.recurring.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentsRecurringQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSelfPaymentsRecurringMutationKey() {
  return ['self', '/self/payments/recurring', 'DELETE'] as const
}

export function getDeleteSelfPaymentsRecurringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.recurring.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.recurring.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.recurring.delete>[0]
      options?: Parameters<typeof client.self.payments.recurring.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfPaymentsRecurringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.recurring.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfPaymentsRecurring<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.recurring.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.recurring.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.recurring.delete>[0]
            options?: Parameters<typeof client.self.payments.recurring.delete>[1]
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
    const mutationDefaults = getDeleteSelfPaymentsRecurringMutationOptions<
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

export function getSelfPaymentsTokensStripeQueryKey() {
  return ['self', '/self/payments/tokens/stripe'] as const
}

export function getSelfPaymentsTokensStripeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.self.payments.tokens.stripe.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfPaymentsTokensStripeQueryKey>
  >({
    queryKey: getSelfPaymentsTokensStripeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.payments.tokens.stripe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfPaymentsTokensStripe<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfPaymentsTokensStripeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.tokens.stripe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfPaymentsTokensStripeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfTokensQueryKey() {
  return ['self', '/self/tokens'] as const
}

export function getSelfTokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.self.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfTokensQueryKey>
  >({
    queryKey: getSelfTokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfTokens<
  TData = Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelfTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.tokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSelfTokensMutationKey() {
  return ['self', '/self/tokens', 'DELETE'] as const
}

export function getDeleteSelfTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.tokens.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.tokens.delete>[0]
      options?: Parameters<typeof client.self.tokens.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.tokens.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.self.tokens.delete>[0]
            options?: Parameters<typeof client.self.tokens.delete>[1]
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
    const mutationDefaults = getDeleteSelfTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSelfTokensTokenMutationKey() {
  return ['self', '/self/tokens/{token}', 'DELETE'] as const
}

export function getDeleteSelfTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.self.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.self.tokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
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
    const mutationDefaults = getDeleteSelfTokensTokenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfValidateEmailQueryKey(
  options?: Parameters<typeof client.self.validate_email.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/validate_email', keyArgs] as const
}

export function getSelfValidateEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.validate_email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.validate_email.get>>['error'], null>,
>(options?: Parameters<typeof client.self.validate_email.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.self.validate_email.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelfValidateEmailQueryKey>
  >({
    queryKey: getSelfValidateEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.self.validate_email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfValidateEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.validate_email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.validate_email.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.validate_email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfValidateEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.validate_email.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfValidateEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSummaryQueryKey() {
  return ['summary', '/summary'] as const
}

export function getSummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSummaryQueryKey>
  >({
    queryKey: getSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSummary<
  TData = Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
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
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersId<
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
          ReturnType<typeof getUsersIdQueryKey>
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
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersIdApplicationsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/applications', params] as const
}

export function getUsersIdApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['applications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdApplicationsQueryKey>
  >({
    queryKey: getUsersIdApplicationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['applications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdApplicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdGitInfoQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/git-info', params] as const
}

export function getUsersUserIdGitInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['git-info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdGitInfoQueryKey>
  >({
    queryKey: getUsersUserIdGitInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['git-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdGitInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdGitInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['git-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdGitInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2ProvidersAddonMatomoResourcesMutationKey() {
  return ['v2', '/v2/providers/addon-matomo/resources', 'POST'] as const
}

export function getPostV2ProvidersAddonMatomoResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
      options?: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProvidersAddonMatomoResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.providers['addon-matomo'].resources.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV2ProvidersAddonMatomoResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
            options?: Parameters<
              (typeof client.v2.providers)['addon-matomo']['resources']['post']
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
    const mutationDefaults = getPostV2ProvidersAddonMatomoResourcesMutationOptions<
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

export function getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationKey() {
  return ['v2', '/v2/providers/addon-matomo/resources/{matomoId}', 'DELETE'] as const
}

export function getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.providers['addon-matomo']
        .resources(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2ProvidersAddonMatomoResourcesMatomoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v2.providers)['addon-matomo']['resources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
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
    const mutationDefaults = getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationOptions<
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

export function getV3LogsAppIdQueryKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}', params] as const
}

export function getV3LogsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsAppIdQueryKey>
  >({
    queryKey: getV3LogsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3LogsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3LogsAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3LogsAppIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV3LogsAppIdDrainsQueryKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}/drains', params] as const
}

export function getV3LogsAppIdDrainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsAppIdDrainsQueryKey>
  >({
    queryKey: getV3LogsAppIdDrainsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        .drains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3LogsAppIdDrains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3LogsAppIdDrainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3LogsAppIdDrainsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV3LogsAppIdDrainsMutationKey() {
  return ['v3', '/v3/logs/{appId}/drains', 'POST'] as const
}

export function getPostV3LogsAppIdDrainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.logs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsAppIdDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(params).drains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3LogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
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
    const mutationDefaults = getPostV3LogsAppIdDrainsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3LogsAppIdDrainsIdOrUrlQueryKey(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
) {
  return ['v3', '/v3/logs/{appId}/drains/:idOrUrl', params, params2] as const
}

export function getV3LogsAppIdDrainsIdOrUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsAppIdDrainsIdOrUrlQueryKey>
  >({
    queryKey: getV3LogsAppIdDrainsIdOrUrlQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        .drains(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3LogsAppIdDrainsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  params2: () => Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3LogsAppIdDrainsIdOrUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3LogsAppIdDrainsIdOrUrlQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV3LogsAppIdDrainsIdOrUrlMutationKey() {
  return ['v3', '/v3/logs/{appId}/drains/:idOrUrl', 'DELETE'] as const
}

export function getDeleteV3LogsAppIdDrainsIdOrUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.logs>[0],
  params2: Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3LogsAppIdDrainsIdOrUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(params).drains(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV3LogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  params2: () => Parameters<ReturnType<typeof client.v3.logs>['drains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']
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
    const mutationDefaults = getDeleteV3LogsAppIdDrainsIdOrUrlMutationOptions<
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

export function getV3LogsAppIdLogsChunkedQueryKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}/logs-chunked', params] as const
}

export function getV3LogsAppIdLogsChunkedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: Parameters<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsAppIdLogsChunkedQueryKey>
  >({
    queryKey: getV3LogsAppIdLogsChunkedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        ['logs-chunked'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3LogsAppIdLogsChunked<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3LogsAppIdLogsChunkedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3LogsAppIdLogsChunkedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3LogsAppIdLogsSocketQueryKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{appId}/logs-socket', params] as const
}

export function getV3LogsAppIdLogsSocketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: Parameters<ReturnType<typeof client.v3.logs>['logs-socket']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsAppIdLogsSocketQueryKey>
  >({
    queryKey: getV3LogsAppIdLogsSocketQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        ['logs-socket'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3LogsAppIdLogsSocket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3LogsAppIdLogsSocketQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-socket']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3LogsAppIdLogsSocketQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey(
  params: Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0],
) {
  return ['v4', '/v4/addon-providers/addon-matomo/addons/{matomoId}', params] as const
}

export function getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey>
  >({
    queryKey: getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4['addon-providers']['addon-matomo']
        .addons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4AddonProvidersAddonMatomoAddonsMatomoId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV4AddonProvidersAddonMatomoTokenValidateQueryKey(
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/addon-providers/addon-matomo/token/validate', keyArgs] as const
}

export function getV4AddonProvidersAddonMatomoTokenValidateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4AddonProvidersAddonMatomoTokenValidateQueryKey>
  >({
    queryKey: getV4AddonProvidersAddonMatomoTokenValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4['addon-providers']['addon-matomo'].token.validate.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function createV4AddonProvidersAddonMatomoTokenValidate<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4AddonProvidersAddonMatomoTokenValidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4AddonProvidersAddonMatomoTokenValidateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
) {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
    params,
  ] as const
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey>
  >({
    queryKey: getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4['addon-providers']['config-provider']
        .addons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4AddonProvidersConfigProviderAddonsConfigurationProviderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
) {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    params,
  ] as const
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey>
  >({
    queryKey: getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4['addon-providers']['config-provider']
        .addons(params)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationKey() {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    'PUT',
  ] as const
}

export function getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['addon-providers']['config-provider']
        .addons(params)
        .env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['env']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v4)['addon-providers']['config-provider']['addons']
              >['env']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v4)['addon-providers']['config-provider']['addons']
              >['env']['put']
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
      getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
) {
  return ['v4', '/v4/networkgroups/organisations/{ownerId}/networkgroups', params] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  options?: Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey>
  >({
    queryKey: getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationKey() {
  return ['v4', '/v4/networkgroups/organisations/{ownerId}/networkgroups', 'POST'] as const
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.networkgroups.organisations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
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
    const mutationDefaults = getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    params,
    params2,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey>
  >({
    queryKey: getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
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
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationOptions<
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

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
    'POST',
  ] as const
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        ['external-peers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']['post']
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
      getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationOptions<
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

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers/{peerId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['external-peers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        ['external-peers'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['external-peers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['external-peers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']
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
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    params,
    params2,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey
    >
  >({
    queryKey: getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    'POST',
  ] as const
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']['post']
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
      getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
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
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey
    >
  >({
    queryKey:
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .members(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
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
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['members']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .members(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['members']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['members']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']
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
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
    params,
    params2,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['peers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey
    >
  >({
    queryKey: getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .peers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['peers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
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
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey
    >
  >({
    queryKey: getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .peers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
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
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .peers(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']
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
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration',
    params,
    params2,
    params3,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >['wireguard']['configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['wireguard']['configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey
    >
  >({
    queryKey:
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .peers(params3)
        .wireguard.configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['wireguard']['configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration/stream',
    params,
    params2,
    params3,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >['wireguard']['configuration']['stream']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['wireguard']['configuration']['stream']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey
    >
  >({
    queryKey:
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .peers(params3)
        .wireguard.configuration.stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['wireguard']['configuration']['stream']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['stream']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
    params,
    params2,
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['stream']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['stream']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey
    >
  >({
    queryKey: getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(params)
        .networkgroups(params2)
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v4.networkgroups.organisations>[0],
  params2: () => Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['stream']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['stream']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVendorAddonsMutationKey() {
  return ['vendor', '/vendor//addons', 'POST'] as const
}

export function getPostVendorAddonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vendor.addons.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.vendor.addons.post>[0]
      options?: Parameters<typeof client.vendor.addons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVendorAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVendorAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vendor.addons.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.vendor.addons.post>[0]
            options?: Parameters<typeof client.vendor.addons.post>[1]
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
    const mutationDefaults = getPostVendorAddonsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVendorAppsAddonIdLogscollectorQueryKey(
  params: Parameters<typeof client.vendor.apps>[0],
) {
  return ['vendor', '/vendor//apps/{addonId}/logscollector', params] as const
}

export function getVendorAppsAddonIdLogscollectorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: Parameters<ReturnType<typeof client.vendor.apps>['logscollector']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVendorAppsAddonIdLogscollectorQueryKey>
  >({
    queryKey: getVendorAppsAddonIdLogscollectorQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vendor
        .apps(params)
        .logscollector.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVendorAppsAddonIdLogscollector<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vendor.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVendorAppsAddonIdLogscollectorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vendor.apps>['logscollector']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVendorAppsAddonIdLogscollectorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVendorAppsQueryKey(options?: Parameters<typeof client.vendor.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vendor', '/vendor/apps', keyArgs] as const
}

export function getVendorAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.vendor.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVendorAppsQueryKey>
  >({
    queryKey: getVendorAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vendor.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVendorApps<
  TData = Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.apps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVendorAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vendor.apps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVendorAppsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVendorAppsAddonIdQueryKey(params: Parameters<typeof client.vendor.apps>[0]) {
  return ['vendor', '/vendor/apps/{addonId}', params] as const
}

export function getVendorAppsAddonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vendor.apps>[0],
  options?: Parameters<ReturnType<typeof client.vendor.apps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVendorAppsAddonIdQueryKey>
  >({
    queryKey: getVendorAppsAddonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vendor
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVendorAppsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vendor.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVendorAppsAddonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vendor.apps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVendorAppsAddonIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutVendorAppsAddonIdMutationKey() {
  return ['vendor', '/vendor/apps/{addonId}', 'PUT'] as const
}

export function getPutVendorAppsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vendor.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVendorAppsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor.apps(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVendorAppsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vendor.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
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
    const mutationDefaults = getPutVendorAppsAddonIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVendorAppsAddonIdConsumptionsMutationKey() {
  return ['vendor', '/vendor/apps/{addonId}/consumptions', 'POST'] as const
}

export function getPostVendorAppsAddonIdConsumptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vendor.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVendorAppsAddonIdConsumptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor.apps(params).consumptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVendorAppsAddonIdConsumptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vendor.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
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
    const mutationDefaults = getPostVendorAppsAddonIdConsumptionsMutationOptions<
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

export function getPutVendorAppsAddonIdMigrationCallbackMutationKey() {
  return ['vendor', '/vendor/apps/{addonId}/migration_callback', 'PUT'] as const
}

export function getPutVendorAppsAddonIdMigrationCallbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vendor.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
      options?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVendorAppsAddonIdMigrationCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor.apps(params).migration_callback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVendorAppsAddonIdMigrationCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vendor.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.vendor.apps>['migration_callback']['put']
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
    const mutationDefaults = getPutVendorAppsAddonIdMigrationCallbackMutationOptions<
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
