import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getActorsKey() {
  return ['actors'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getDefenderDevicesKey() {
  return ['defender_devices'] as const
}

export function getDefenderPostureProvidersKey() {
  return ['defender_posture_providers'] as const
}

export function getEmailOtpAuthProvidersKey() {
  return ['email_otp_auth_providers'] as const
}

export function getEntraAuthProvidersKey() {
  return ['entra_auth_providers'] as const
}

export function getEntraDirectoriesKey() {
  return ['entra_directories'] as const
}

export function getGithubAuthProvidersKey() {
  return ['github_auth_providers'] as const
}

export function getGoogleAuthProvidersKey() {
  return ['google_auth_providers'] as const
}

export function getGoogleDirectoriesKey() {
  return ['google_directories'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getIntuneDevicesKey() {
  return ['intune_devices'] as const
}

export function getIntunePostureProvidersKey() {
  return ['intune_posture_providers'] as const
}

export function getIruDevicesKey() {
  return ['iru_devices'] as const
}

export function getIruPostureProvidersKey() {
  return ['iru_posture_providers'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getOidcAuthProvidersKey() {
  return ['oidc_auth_providers'] as const
}

export function getOktaAuthProvidersKey() {
  return ['okta_auth_providers'] as const
}

export function getOktaDirectoriesKey() {
  return ['okta_directories'] as const
}

export function getPoliciesKey() {
  return ['policies'] as const
}

export function getPostureFieldsKey() {
  return ['posture_fields'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getSantaDevicesKey() {
  return ['santa_devices'] as const
}

export function getSantaPostureProvidersKey() {
  return ['santa_posture_providers'] as const
}

export function getSentineloneDevicesKey() {
  return ['sentinelone_devices'] as const
}

export function getSentinelonePostureProvidersKey() {
  return ['sentinelone_posture_providers'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getSophosDevicesKey() {
  return ['sophos_devices'] as const
}

export function getSophosPostureProvidersKey() {
  return ['sophos_posture_providers'] as const
}

export function getX509AuthProviderKey() {
  return ['x509_auth_provider'] as const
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

export function getActorsActorIdExternalIdentitiesQueryKey(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['external_identities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actors', '/actors/{actor_id}/external_identities', params, keyArgs] as const
}

export function getActorsActorIdExternalIdentitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['external_identities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActorsActorIdExternalIdentitiesQueryKey>
  >({
    queryKey: getActorsActorIdExternalIdentitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actors(params)
        .external_identities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActorsActorIdExternalIdentities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActorsActorIdExternalIdentitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actors>['external_identities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActorsActorIdExternalIdentitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getClientsIdQueryKey(params: Parameters<typeof client.clients>[0]) {
  return ['clients', '/clients/{id}', params] as const
}

export function getClientsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsIdQueryKey>
  >({
    queryKey: getClientsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.clients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClientsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClientsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutClientsIdMutationKey() {
  return ['clients', '/clients/{id}', 'PUT'] as const
}

export function getPutClientsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteClientsIdMutationKey() {
  return ['clients', '/clients/{id}', 'DELETE'] as const
}

export function getDeleteClientsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteClientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchClientsIdMutationKey() {
  return ['clients', '/clients/{id}', 'PATCH'] as const
}

export function getPatchClientsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchClientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSitesSiteIdGatewaysIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return ['sites', '/sites/{site_id}/gateways/{id}', params, params2] as const
}

export function getSitesSiteIdGatewaysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdGatewaysIdQueryKey>
  >({
    queryKey: getSitesSiteIdGatewaysIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .gateways(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSitesSiteIdGatewaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSitesSiteIdGatewaysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSitesSiteIdGatewaysIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSitesSiteIdGatewaysIdMutationKey() {
  return ['sites', '/sites/{site_id}/gateways/{id}', 'PUT'] as const
}

export function getPutSitesSiteIdGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateways(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSitesSiteIdGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSitesSiteIdGatewaysIdMutationKey() {
  return ['sites', '/sites/{site_id}/gateways/{id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateways(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']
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
    const mutationDefaults = getDeleteSitesSiteIdGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSitesSiteIdGatewaysIdMutationKey() {
  return ['sites', '/sites/{site_id}/gateways/{id}', 'PATCH'] as const
}

export function getPatchSitesSiteIdGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesSiteIdGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateways(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']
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
    const mutationDefaults = getPatchSitesSiteIdGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getSantaPostureProvidersQueryKey(
  options?: Parameters<typeof client.santa_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['santa_posture_providers', '/santa_posture_providers', keyArgs] as const
}

export function getSantaPostureProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.santa_posture_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.santa_posture_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSantaPostureProvidersQueryKey>
  >({
    queryKey: getSantaPostureProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.santa_posture_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSantaPostureProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.santa_posture_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSantaPostureProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.santa_posture_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSantaPostureProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGithubAuthProvidersIdQueryKey(
  params: Parameters<typeof client.github_auth_providers>[0],
) {
  return ['github_auth_providers', '/github_auth_providers/{id}', params] as const
}

export function getGithubAuthProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.github_auth_providers>[0],
  options?: Parameters<ReturnType<typeof client.github_auth_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGithubAuthProvidersIdQueryKey>
  >({
    queryKey: getGithubAuthProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .github_auth_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGithubAuthProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.github_auth_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGithubAuthProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.github_auth_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGithubAuthProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostureFieldsQueryKey(
  options?: Parameters<typeof client.posture_fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posture_fields', '/posture_fields', keyArgs] as const
}

export function getPostureFieldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posture_fields.get>>['error'], null>,
>(options?: Parameters<typeof client.posture_fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostureFieldsQueryKey>
  >({
    queryKey: getPostureFieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posture_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPostureFields<
  TData = Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posture_fields.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPostureFieldsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.posture_fields.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPostureFieldsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOidcAuthProvidersQueryKey(
  options?: Parameters<typeof client.oidc_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oidc_auth_providers', '/oidc_auth_providers', keyArgs] as const
}

export function getOidcAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oidc_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.oidc_auth_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOidcAuthProvidersQueryKey>
  >({
    queryKey: getOidcAuthProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oidc_auth_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOidcAuthProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.oidc_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oidc_auth_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOidcAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oidc_auth_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOidcAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSitesSiteIdGatewayTokensIdMutationKey() {
  return ['sites', '/sites/{site_id}/gateway_tokens/{id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdGatewayTokensIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateway_tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdGatewayTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .gateway_tokens(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSitesSiteIdGatewayTokensId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateway_tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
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
    const mutationDefaults = getDeleteSitesSiteIdGatewayTokensIdMutationOptions<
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

export function getSentinelonePostureProvidersQueryKey(
  options?: Parameters<typeof client.sentinelone_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers', keyArgs] as const
}

export function getSentinelonePostureProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sentinelone_posture_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSentinelonePostureProvidersQueryKey>
  >({
    queryKey: getSentinelonePostureProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sentinelone_posture_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSentinelonePostureProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentinelonePostureProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sentinelone_posture_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSentinelonePostureProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getActorsIdQueryKey(params: Parameters<typeof client.actors>[0]) {
  return ['actors', '/actors/{id}', params] as const
}

export function getActorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActorsIdQueryKey>
  >({
    queryKey: getActorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutActorsIdMutationKey() {
  return ['actors', '/actors/{id}', 'PUT'] as const
}

export function getPutActorsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actors>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.actors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actors(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.actors>['put']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutActorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteActorsIdMutationKey() {
  return ['actors', '/actors/{id}', 'DELETE'] as const
}

export function getDeleteActorsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.actors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.actors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteActorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchActorsIdMutationKey() {
  return ['actors', '/actors/{id}', 'PATCH'] as const
}

export function getPatchActorsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.actors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchActorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actors(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.actors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchActorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutClientsIdVerifyMutationKey() {
  return ['clients', '/clients/{id}/verify', 'PUT'] as const
}

export function getPutClientsIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClientsIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).verify.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutClientsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClientsIdVerifyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActorsActorIdClientTokensQueryKey(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actors', '/actors/{actor_id}/client_tokens', params, keyArgs] as const
}

export function getActorsActorIdClientTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActorsActorIdClientTokensQueryKey>
  >({
    queryKey: getActorsActorIdClientTokensQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actors(params)
        .client_tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActorsActorIdClientTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActorsActorIdClientTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActorsActorIdClientTokensQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActorsActorIdClientTokensMutationKey() {
  return ['actors', '/actors/{actor_id}/client_tokens', 'POST'] as const
}

export function getPostActorsActorIdClientTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActorsActorIdClientTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actors(params).client_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActorsActorIdClientTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActorsActorIdClientTokensMutationOptions<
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

export function getDeleteActorsActorIdClientTokensMutationKey() {
  return ['actors', '/actors/{actor_id}/client_tokens', 'DELETE'] as const
}

export function getDeleteActorsActorIdClientTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActorsActorIdClientTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actors(params).client_tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteActorsActorIdClientTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteActorsActorIdClientTokensMutationOptions<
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

export function getActorsActorIdClientTokensIdQueryKey(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
) {
  return ['actors', '/actors/{actor_id}/client_tokens/{id}', params, params2] as const
}

export function getActorsActorIdClientTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActorsActorIdClientTokensIdQueryKey>
  >({
    queryKey: getActorsActorIdClientTokensIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actors(params)
        .client_tokens(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActorsActorIdClientTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actors>[0],
  params2: () => Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActorsActorIdClientTokensIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActorsActorIdClientTokensIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteActorsActorIdClientTokensIdMutationKey() {
  return ['actors', '/actors/{actor_id}/client_tokens/{id}', 'DELETE'] as const
}

export function getDeleteActorsActorIdClientTokensIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActorsActorIdClientTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .actors(params)
        .client_tokens(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteActorsActorIdClientTokensId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  params2: () => Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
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
    const mutationDefaults = getDeleteActorsActorIdClientTokensIdMutationOptions<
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

export function getEmailOtpAuthProvidersQueryKey(
  options?: Parameters<typeof client.email_otp_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email_otp_auth_providers', '/email_otp_auth_providers', keyArgs] as const
}

export function getEmailOtpAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.email_otp_auth_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailOtpAuthProvidersQueryKey>
  >({
    queryKey: getEmailOtpAuthProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.email_otp_auth_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEmailOtpAuthProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEmailOtpAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email_otp_auth_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmailOtpAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEntraAuthProvidersQueryKey(
  options?: Parameters<typeof client.entra_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entra_auth_providers', '/entra_auth_providers', keyArgs] as const
}

export function getEntraAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entra_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entra_auth_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.entra_auth_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entra_auth_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntraAuthProvidersQueryKey>
  >({
    queryKey: getEntraAuthProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entra_auth_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntraAuthProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.entra_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entra_auth_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.entra_auth_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntraAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entra_auth_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntraAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIruPostureProvidersIdQueryKey(
  params: Parameters<typeof client.iru_posture_providers>[0],
) {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', params] as const
}

export function getIruPostureProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_posture_providers>[0],
  options?: Parameters<ReturnType<typeof client.iru_posture_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIruPostureProvidersIdQueryKey>
  >({
    queryKey: getIruPostureProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .iru_posture_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIruPostureProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.iru_posture_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIruPostureProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.iru_posture_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIruPostureProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutIruPostureProvidersIdMutationKey() {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', 'PUT'] as const
}

export function getPutIruPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.iru_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIruPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iru_posture_providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.iru_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIruPostureProvidersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIruPostureProvidersIdMutationKey() {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', 'DELETE'] as const
}

export function getDeleteIruPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.iru_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIruPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iru_posture_providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.iru_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIruPostureProvidersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchIruPostureProvidersIdMutationKey() {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', 'PATCH'] as const
}

export function getPatchIruPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.iru_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIruPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iru_posture_providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.iru_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchIruPostureProvidersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSitesQueryKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function getSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesQueryKey>
  >({
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSitesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSitesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSitesMutationKey() {
  return ['sites', '/sites', 'POST'] as const
}

export function getPostSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sites.post>[0]
      options?: Parameters<typeof client.sites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sites.post>[0]
            options?: Parameters<typeof client.sites.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSitesIdQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{id}', params] as const
}

export function getSitesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesIdQueryKey>
  >({
    queryKey: getSitesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSitesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSitesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSitesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSitesIdMutationKey() {
  return ['sites', '/sites/{id}', 'PUT'] as const
}

export function getPutSitesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSitesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSitesIdMutationKey() {
  return ['sites', '/sites/{id}', 'DELETE'] as const
}

export function getDeleteSitesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSitesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSitesIdMutationKey() {
  return ['sites', '/sites/{id}', 'PATCH'] as const
}

export function getPatchSitesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSitesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGoogleAuthProvidersQueryKey(
  options?: Parameters<typeof client.google_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['google_auth_providers', '/google_auth_providers', keyArgs] as const
}

export function getGoogleAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.google_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.google_auth_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.google_auth_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.google_auth_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoogleAuthProvidersQueryKey>
  >({
    queryKey: getGoogleAuthProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.google_auth_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGoogleAuthProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.google_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.google_auth_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.google_auth_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGoogleAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.google_auth_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGoogleAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPoliciesIdQueryKey(params: Parameters<typeof client.policies>[0]) {
  return ['policies', '/policies/{id}', params] as const
}

export function getPoliciesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesIdQueryKey>
  >({
    queryKey: getPoliciesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoliciesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoliciesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPoliciesIdMutationKey() {
  return ['policies', '/policies/{id}', 'PUT'] as const
}

export function getPutPoliciesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPoliciesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPoliciesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePoliciesIdMutationKey() {
  return ['policies', '/policies/{id}', 'DELETE'] as const
}

export function getDeletePoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePoliciesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchPoliciesIdMutationKey() {
  return ['policies', '/policies/{id}', 'PATCH'] as const
}

export function getPatchPoliciesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPoliciesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPoliciesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIntunePostureProvidersIdQueryKey(
  params: Parameters<typeof client.intune_posture_providers>[0],
) {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', params] as const
}

export function getIntunePostureProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_posture_providers>[0],
  options?: Parameters<ReturnType<typeof client.intune_posture_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntunePostureProvidersIdQueryKey>
  >({
    queryKey: getIntunePostureProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .intune_posture_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIntunePostureProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.intune_posture_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntunePostureProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.intune_posture_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntunePostureProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutIntunePostureProvidersIdMutationKey() {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', 'PUT'] as const
}

export function getPutIntunePostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.intune_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntunePostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intune_posture_providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.intune_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIntunePostureProvidersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIntunePostureProvidersIdMutationKey() {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', 'DELETE'] as const
}

export function getDeleteIntunePostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.intune_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntunePostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intune_posture_providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.intune_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIntunePostureProvidersIdMutationOptions<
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

export function getPatchIntunePostureProvidersIdMutationKey() {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', 'PATCH'] as const
}

export function getPatchIntunePostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.intune_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIntunePostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intune_posture_providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.intune_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchIntunePostureProvidersIdMutationOptions<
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

export function getX509AuthProviderQueryKey() {
  return ['x509_auth_provider', '/x509_auth_provider'] as const
}

export function getX509AuthProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.x509_auth_provider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.x509_auth_provider.get>>['error'], null>,
>(options?: Parameters<typeof client.x509_auth_provider.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.x509_auth_provider.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getX509AuthProviderQueryKey>
  >({
    queryKey: getX509AuthProviderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.x509_auth_provider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createX509AuthProvider<
  TData = Extract<
    Awaited<ReturnType<typeof client.x509_auth_provider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.x509_auth_provider.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.x509_auth_provider.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getX509AuthProviderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.x509_auth_provider.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getX509AuthProviderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getResourcesQueryKey(options?: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources', keyArgs] as const
}

export function getResourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesQueryKey>
  >({
    queryKey: getResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostResourcesMutationKey() {
  return ['resources', '/resources', 'POST'] as const
}

export function getPostResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.post>[0]
      options?: Parameters<typeof client.resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resources.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resources.post>[0]
            options?: Parameters<typeof client.resources.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostResourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActorsActorIdExternalIdentitiesIdQueryKey(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
) {
  return ['actors', '/actors/{actor_id}/external_identities/{id}', params, params2] as const
}

export function getActorsActorIdExternalIdentitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActorsActorIdExternalIdentitiesIdQueryKey>
  >({
    queryKey: getActorsActorIdExternalIdentitiesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actors(params)
        .external_identities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActorsActorIdExternalIdentitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.actors>[0],
  params2: () => Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActorsActorIdExternalIdentitiesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActorsActorIdExternalIdentitiesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteActorsActorIdExternalIdentitiesIdMutationKey() {
  return ['actors', '/actors/{actor_id}/external_identities/{id}', 'DELETE'] as const
}

export function getDeleteActorsActorIdExternalIdentitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActorsActorIdExternalIdentitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .actors(params)
        .external_identities(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteActorsActorIdExternalIdentitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actors>[0],
  params2: () => Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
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
    const mutationDefaults = getDeleteActorsActorIdExternalIdentitiesIdMutationOptions<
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

export function getSentineloneDevicesQueryKey(
  options?: Parameters<typeof client.sentinelone_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sentinelone_devices', '/sentinelone_devices', keyArgs] as const
}

export function getSentineloneDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sentinelone_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sentinelone_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.sentinelone_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sentinelone_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSentineloneDevicesQueryKey>
  >({
    queryKey: getSentineloneDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sentinelone_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSentineloneDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.sentinelone_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sentinelone_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sentinelone_devices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentineloneDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sentinelone_devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSentineloneDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOktaAuthProvidersQueryKey(
  options?: Parameters<typeof client.okta_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['okta_auth_providers', '/okta_auth_providers', keyArgs] as const
}

export function getOktaAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.okta_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.okta_auth_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.okta_auth_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.okta_auth_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOktaAuthProvidersQueryKey>
  >({
    queryKey: getOktaAuthProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.okta_auth_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOktaAuthProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.okta_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.okta_auth_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.okta_auth_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOktaAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.okta_auth_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOktaAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIntuneDevicesIdQueryKey(params: Parameters<typeof client.intune_devices>[0]) {
  return ['intune_devices', '/intune_devices/{id}', params] as const
}

export function getIntuneDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_devices>[0],
  options?: Parameters<ReturnType<typeof client.intune_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntuneDevicesIdQueryKey>
  >({
    queryKey: getIntuneDevicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .intune_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIntuneDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.intune_devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntuneDevicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.intune_devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntuneDevicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSophosPostureProvidersQueryKey(
  options?: Parameters<typeof client.sophos_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sophos_posture_providers', '/sophos_posture_providers', keyArgs] as const
}

export function getSophosPostureProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_posture_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.sophos_posture_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSophosPostureProvidersQueryKey>
  >({
    queryKey: getSophosPostureProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sophos_posture_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSophosPostureProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_posture_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSophosPostureProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sophos_posture_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSophosPostureProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDefenderPostureProvidersIdQueryKey(
  params: Parameters<typeof client.defender_posture_providers>[0],
) {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', params] as const
}

export function getDefenderPostureProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_posture_providers>[0],
  options?: Parameters<ReturnType<typeof client.defender_posture_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDefenderPostureProvidersIdQueryKey>
  >({
    queryKey: getDefenderPostureProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .defender_posture_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDefenderPostureProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.defender_posture_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDefenderPostureProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.defender_posture_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDefenderPostureProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDefenderPostureProvidersIdMutationKey() {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', 'PUT'] as const
}

export function getPutDefenderPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.defender_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDefenderPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.defender_posture_providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.defender_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDefenderPostureProvidersIdMutationOptions<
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

export function getDeleteDefenderPostureProvidersIdMutationKey() {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', 'DELETE'] as const
}

export function getDeleteDefenderPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.defender_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDefenderPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.defender_posture_providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.defender_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDefenderPostureProvidersIdMutationOptions<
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

export function getPatchDefenderPostureProvidersIdMutationKey() {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', 'PATCH'] as const
}

export function getPatchDefenderPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.defender_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDefenderPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.defender_posture_providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.defender_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDefenderPostureProvidersIdMutationOptions<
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

export function getIntunePostureProvidersQueryKey(
  options?: Parameters<typeof client.intune_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intune_posture_providers', '/intune_posture_providers', keyArgs] as const
}

export function getIntunePostureProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intune_posture_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.intune_posture_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntunePostureProvidersQueryKey>
  >({
    queryKey: getIntunePostureProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.intune_posture_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntunePostureProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intune_posture_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntunePostureProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intune_posture_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntunePostureProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsGroupIdMembershipsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/memberships', params, keyArgs] as const
}

export function getGroupsGroupIdMembershipsQueryOptions<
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
    ReturnType<typeof getGroupsGroupIdMembershipsQueryKey>
  >({
    queryKey: getGroupsGroupIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdMemberships<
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
          ReturnType<typeof getGroupsGroupIdMembershipsQueryKey>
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
      ...getGroupsGroupIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutGroupsGroupIdMembershipsMutationKey() {
  return ['groups', '/groups/{group_id}/memberships', 'PUT'] as const
}

export function getPutGroupsGroupIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).memberships.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGroupsGroupIdMembershipsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchGroupsGroupIdMembershipsMutationKey() {
  return ['groups', '/groups/{group_id}/memberships', 'PATCH'] as const
}

export function getPatchGroupsGroupIdMembershipsMutationOptions<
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
    mutationKey: getPatchGroupsGroupIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).memberships.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupsGroupIdMemberships<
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
    const mutationDefaults = getPatchGroupsGroupIdMembershipsMutationOptions<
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

export function getGoogleDirectoriesQueryKey(
  options?: Parameters<typeof client.google_directories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['google_directories', '/google_directories', keyArgs] as const
}

export function getGoogleDirectoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.google_directories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.google_directories.get>>['error'], null>,
>(options?: Parameters<typeof client.google_directories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.google_directories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoogleDirectoriesQueryKey>
  >({
    queryKey: getGoogleDirectoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.google_directories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGoogleDirectories<
  TData = Extract<
    Awaited<ReturnType<typeof client.google_directories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.google_directories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.google_directories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGoogleDirectoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.google_directories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGoogleDirectoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSentineloneDevicesSentineloneAgentQueryKey(
  params: Parameters<typeof client.sentinelone_devices>[0],
) {
  return ['sentinelone_devices', '/sentinelone_devices/{sentinelone_agent}', params] as const
}

export function getSentineloneDevicesSentineloneAgentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_devices>[0],
  options?: Parameters<ReturnType<typeof client.sentinelone_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSentineloneDevicesSentineloneAgentQueryKey>
  >({
    queryKey: getSentineloneDevicesSentineloneAgentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sentinelone_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSentineloneDevicesSentineloneAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sentinelone_devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentineloneDevicesSentineloneAgentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sentinelone_devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSentineloneDevicesSentineloneAgentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSantaPostureProvidersIdQueryKey(
  params: Parameters<typeof client.santa_posture_providers>[0],
) {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', params] as const
}

export function getSantaPostureProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_posture_providers>[0],
  options?: Parameters<ReturnType<typeof client.santa_posture_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSantaPostureProvidersIdQueryKey>
  >({
    queryKey: getSantaPostureProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .santa_posture_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSantaPostureProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.santa_posture_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSantaPostureProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.santa_posture_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSantaPostureProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSantaPostureProvidersIdMutationKey() {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', 'PUT'] as const
}

export function getPutSantaPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.santa_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSantaPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.santa_posture_providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.santa_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSantaPostureProvidersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSantaPostureProvidersIdMutationKey() {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', 'DELETE'] as const
}

export function getDeleteSantaPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.santa_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSantaPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.santa_posture_providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.santa_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSantaPostureProvidersIdMutationOptions<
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

export function getPatchSantaPostureProvidersIdMutationKey() {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', 'PATCH'] as const
}

export function getPatchSantaPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.santa_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSantaPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.santa_posture_providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.santa_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSantaPostureProvidersIdMutationOptions<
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

export function getGoogleDirectoriesIdQueryKey(
  params: Parameters<typeof client.google_directories>[0],
) {
  return ['google_directories', '/google_directories/{id}', params] as const
}

export function getGoogleDirectoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.google_directories>[0],
  options?: Parameters<ReturnType<typeof client.google_directories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoogleDirectoriesIdQueryKey>
  >({
    queryKey: getGoogleDirectoriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .google_directories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGoogleDirectoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.google_directories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGoogleDirectoriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.google_directories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGoogleDirectoriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSantaDevicesQueryKey(options?: Parameters<typeof client.santa_devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['santa_devices', '/santa_devices', keyArgs] as const
}

export function getSantaDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.santa_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.santa_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSantaDevicesQueryKey>
  >({
    queryKey: getSantaDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.santa_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSantaDevices<
  TData = Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.santa_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSantaDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.santa_devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSantaDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutClientsIdUnverifyMutationKey() {
  return ['clients', '/clients/{id}/unverify', 'PUT'] as const
}

export function getPutClientsIdUnverifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClientsIdUnverifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).unverify.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutClientsIdUnverify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClientsIdUnverifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getResourcesIdQueryKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{id}', params] as const
}

export function getResourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesIdQueryKey>
  >({
    queryKey: getResourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getResourcesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutResourcesIdMutationKey() {
  return ['resources', '/resources/{id}', 'PUT'] as const
}

export function getPutResourcesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutResourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutResourcesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteResourcesIdMutationKey() {
  return ['resources', '/resources/{id}', 'DELETE'] as const
}

export function getDeleteResourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteResourcesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchResourcesIdMutationKey() {
  return ['resources', '/resources/{id}', 'PATCH'] as const
}

export function getPatchResourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchResourcesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEntraDirectoriesQueryKey(
  options?: Parameters<typeof client.entra_directories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entra_directories', '/entra_directories', keyArgs] as const
}

export function getEntraDirectoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entra_directories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entra_directories.get>>['error'], null>,
>(options?: Parameters<typeof client.entra_directories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entra_directories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntraDirectoriesQueryKey>
  >({
    queryKey: getEntraDirectoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entra_directories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntraDirectories<
  TData = Extract<
    Awaited<ReturnType<typeof client.entra_directories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entra_directories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.entra_directories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntraDirectoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entra_directories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntraDirectoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEntraAuthProvidersIdQueryKey(
  params: Parameters<typeof client.entra_auth_providers>[0],
) {
  return ['entra_auth_providers', '/entra_auth_providers/{id}', params] as const
}

export function getEntraAuthProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entra_auth_providers>[0],
  options?: Parameters<ReturnType<typeof client.entra_auth_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntraAuthProvidersIdQueryKey>
  >({
    queryKey: getEntraAuthProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entra_auth_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntraAuthProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entra_auth_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntraAuthProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entra_auth_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntraAuthProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getClientsQueryKey(options?: Parameters<typeof client.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients', keyArgs] as const
}

export function getClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsQueryKey>
  >({
    queryKey: getClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSophosDevicesIdQueryKey(params: Parameters<typeof client.sophos_devices>[0]) {
  return ['sophos_devices', '/sophos_devices/{id}', params] as const
}

export function getSophosDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_devices>[0],
  options?: Parameters<ReturnType<typeof client.sophos_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSophosDevicesIdQueryKey>
  >({
    queryKey: getSophosDevicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sophos_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSophosDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sophos_devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSophosDevicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sophos_devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSophosDevicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSitesSiteIdGatewayTokensMutationKey() {
  return ['sites', '/sites/{site_id}/gateway_tokens', 'POST'] as const
}

export function getPostSitesSiteIdGatewayTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdGatewayTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateway_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSitesSiteIdGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSitesSiteIdGatewayTokensMutationOptions<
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

export function getDeleteSitesSiteIdGatewayTokensMutationKey() {
  return ['sites', '/sites/{site_id}/gateway_tokens', 'DELETE'] as const
}

export function getDeleteSitesSiteIdGatewayTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdGatewayTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateway_tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSitesSiteIdGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSitesSiteIdGatewayTokensMutationOptions<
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

export function getIruDevicesIdQueryKey(params: Parameters<typeof client.iru_devices>[0]) {
  return ['iru_devices', '/iru_devices/{id}', params] as const
}

export function getIruDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_devices>[0],
  options?: Parameters<ReturnType<typeof client.iru_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIruDevicesIdQueryKey>
  >({
    queryKey: getIruDevicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .iru_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIruDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.iru_devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIruDevicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.iru_devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIruDevicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIntuneDevicesQueryKey(
  options?: Parameters<typeof client.intune_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intune_devices', '/intune_devices', keyArgs] as const
}

export function getIntuneDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intune_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.intune_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntuneDevicesQueryKey>
  >({
    queryKey: getIntuneDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.intune_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntuneDevices<
  TData = Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intune_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIntuneDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intune_devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntuneDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getResourcesResourceIdPoolMembersQueryKey(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['pool_members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{resource_id}/pool_members', params, keyArgs] as const
}

export function getResourcesResourceIdPoolMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['pool_members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesResourceIdPoolMembersQueryKey>
  >({
    queryKey: getResourcesResourceIdPoolMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .pool_members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createResourcesResourceIdPoolMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesResourceIdPoolMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['pool_members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResourcesResourceIdPoolMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutResourcesResourceIdPoolMembersMutationKey() {
  return ['resources', '/resources/{resource_id}/pool_members', 'PUT'] as const
}

export function getPutResourcesResourceIdPoolMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResourcesResourceIdPoolMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).pool_members.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutResourcesResourceIdPoolMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutResourcesResourceIdPoolMembersMutationOptions<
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

export function getPatchResourcesResourceIdPoolMembersMutationKey() {
  return ['resources', '/resources/{resource_id}/pool_members', 'PATCH'] as const
}

export function getPatchResourcesResourceIdPoolMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourcesResourceIdPoolMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).pool_members.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchResourcesResourceIdPoolMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchResourcesResourceIdPoolMembersMutationOptions<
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

export function getGithubAuthProvidersQueryKey(
  options?: Parameters<typeof client.github_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github_auth_providers', '/github_auth_providers', keyArgs] as const
}

export function getGithubAuthProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.github_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github_auth_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.github_auth_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.github_auth_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGithubAuthProvidersQueryKey>
  >({
    queryKey: getGithubAuthProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.github_auth_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGithubAuthProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.github_auth_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github_auth_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.github_auth_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGithubAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github_auth_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGithubAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEntraDirectoriesIdQueryKey(
  params: Parameters<typeof client.entra_directories>[0],
) {
  return ['entra_directories', '/entra_directories/{id}', params] as const
}

export function getEntraDirectoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entra_directories>[0],
  options?: Parameters<ReturnType<typeof client.entra_directories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntraDirectoriesIdQueryKey>
  >({
    queryKey: getEntraDirectoriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entra_directories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEntraDirectoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entra_directories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEntraDirectoriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entra_directories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntraDirectoriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSentinelonePostureProvidersIdQueryKey(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
) {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', params] as const
}

export function getSentinelonePostureProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSentinelonePostureProvidersIdQueryKey>
  >({
    queryKey: getSentinelonePostureProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sentinelone_posture_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSentinelonePostureProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentinelonePostureProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSentinelonePostureProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSentinelonePostureProvidersIdMutationKey() {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', 'PUT'] as const
}

export function getPutSentinelonePostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sentinelone_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSentinelonePostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sentinelone_posture_providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSentinelonePostureProvidersIdMutationOptions<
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

export function getDeleteSentinelonePostureProvidersIdMutationKey() {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', 'DELETE'] as const
}

export function getDeleteSentinelonePostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sentinelone_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSentinelonePostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sentinelone_posture_providers(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.sentinelone_posture_providers>['delete']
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
    const mutationDefaults = getDeleteSentinelonePostureProvidersIdMutationOptions<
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

export function getPatchSentinelonePostureProvidersIdMutationKey() {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', 'PATCH'] as const
}

export function getPatchSentinelonePostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sentinelone_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSentinelonePostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sentinelone_posture_providers(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.sentinelone_posture_providers>['patch']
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
    const mutationDefaults = getPatchSentinelonePostureProvidersIdMutationOptions<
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

export function getEmailOtpAuthProvidersIdQueryKey(
  params: Parameters<typeof client.email_otp_auth_providers>[0],
) {
  return ['email_otp_auth_providers', '/email_otp_auth_providers/{id}', params] as const
}

export function getEmailOtpAuthProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_otp_auth_providers>[0],
  options?: Parameters<ReturnType<typeof client.email_otp_auth_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailOtpAuthProvidersIdQueryKey>
  >({
    queryKey: getEmailOtpAuthProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .email_otp_auth_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEmailOtpAuthProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.email_otp_auth_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEmailOtpAuthProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.email_otp_auth_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEmailOtpAuthProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOktaDirectoriesIdQueryKey(
  params: Parameters<typeof client.okta_directories>[0],
) {
  return ['okta_directories', '/okta_directories/{id}', params] as const
}

export function getOktaDirectoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.okta_directories>[0],
  options?: Parameters<ReturnType<typeof client.okta_directories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOktaDirectoriesIdQueryKey>
  >({
    queryKey: getOktaDirectoriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .okta_directories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOktaDirectoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.okta_directories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOktaDirectoriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.okta_directories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOktaDirectoriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIruDevicesQueryKey(options?: Parameters<typeof client.iru_devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['iru_devices', '/iru_devices', keyArgs] as const
}

export function getIruDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.iru_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.iru_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIruDevicesQueryKey>
  >({
    queryKey: getIruDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.iru_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIruDevices<
  TData = Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.iru_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIruDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.iru_devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIruDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{id}', params] as const
}

export function getGroupsIdQueryOptions<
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
    ReturnType<typeof getGroupsIdQueryKey>
  >({
    queryKey: getGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsId<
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
          ReturnType<typeof getGroupsIdQueryKey>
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
    return { ...getGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'PUT'] as const
}

export function getPutGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'DELETE'] as const
}

export function getDeleteGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'PATCH'] as const
}

export function getPatchGroupsIdMutationOptions<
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
    mutationKey: getPatchGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupsId<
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
    const mutationDefaults = getPatchGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLogsLogIdQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{log_id}', params] as const
}

export function getLogsLogIdQueryOptions<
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
    ReturnType<typeof getLogsLogIdQueryKey>
  >({
    queryKey: getLogsLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsLogId<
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
          ReturnType<typeof getLogsLogIdQueryKey>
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
    return { ...getLogsLogIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOidcAuthProvidersIdQueryKey(
  params: Parameters<typeof client.oidc_auth_providers>[0],
) {
  return ['oidc_auth_providers', '/oidc_auth_providers/{id}', params] as const
}

export function getOidcAuthProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oidc_auth_providers>[0],
  options?: Parameters<ReturnType<typeof client.oidc_auth_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOidcAuthProvidersIdQueryKey>
  >({
    queryKey: getOidcAuthProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .oidc_auth_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOidcAuthProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.oidc_auth_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOidcAuthProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oidc_auth_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOidcAuthProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSitesSiteIdGatewaysQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['gateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/gateways', params, keyArgs] as const
}

export function getSitesSiteIdGatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['gateways']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdGatewaysQueryKey>
  >({
    queryKey: getSitesSiteIdGatewaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .gateways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSitesSiteIdGateways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSitesSiteIdGatewaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['gateways']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSitesSiteIdGatewaysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSitesSiteIdGatewaysMutationKey() {
  return ['sites', '/sites/{site_id}/gateways', 'POST'] as const
}

export function getPostSitesSiteIdGatewaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateways.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSitesSiteIdGateways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSitesSiteIdGatewaysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDefenderDevicesQueryKey(
  options?: Parameters<typeof client.defender_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['defender_devices', '/defender_devices', keyArgs] as const
}

export function getDefenderDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.defender_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.defender_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDefenderDevicesQueryKey>
  >({
    queryKey: getDefenderDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.defender_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDefenderDevices<
  TData = Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.defender_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDefenderDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.defender_devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDefenderDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPoliciesQueryKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function getPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesQueryKey>
  >({
    queryKey: getPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPoliciesMutationKey() {
  return ['policies', '/policies', 'POST'] as const
}

export function getPostPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.policies.post>[0]
      options?: Parameters<typeof client.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.policies.post>[0]
            options?: Parameters<typeof client.policies.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLogsQueryKey(options: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options: Parameters<typeof client.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsQueryKey>
  >({
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSophosDevicesQueryKey(
  options?: Parameters<typeof client.sophos_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sophos_devices', '/sophos_devices', keyArgs] as const
}

export function getSophosDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.sophos_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSophosDevicesQueryKey>
  >({
    queryKey: getSophosDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sophos_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSophosDevices<
  TData = Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSophosDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sophos_devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSophosDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getActorsQueryKey(options?: Parameters<typeof client.actors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actors', '/actors', keyArgs] as const
}

export function getActorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actors.get>>['error'], null>,
>(options?: Parameters<typeof client.actors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActorsQueryKey>
  >({
    queryKey: getActorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.actors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActors<
  TData = Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActorsMutationKey() {
  return ['actors', '/actors', 'POST'] as const
}

export function getPostActorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.actors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.actors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.actors.post>[0]
      options?: Parameters<typeof client.actors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActors<
  TError = Exclude<Awaited<ReturnType<typeof client.actors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.actors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.actors.post>[0]
            options?: Parameters<typeof client.actors.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOktaDirectoriesQueryKey(
  options?: Parameters<typeof client.okta_directories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['okta_directories', '/okta_directories', keyArgs] as const
}

export function getOktaDirectoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.okta_directories.get>>['error'], null>,
>(options?: Parameters<typeof client.okta_directories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOktaDirectoriesQueryKey>
  >({
    queryKey: getOktaDirectoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.okta_directories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOktaDirectories<
  TData = Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.okta_directories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOktaDirectoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.okta_directories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOktaDirectoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSantaDevicesIdQueryKey(params: Parameters<typeof client.santa_devices>[0]) {
  return ['santa_devices', '/santa_devices/{id}', params] as const
}

export function getSantaDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_devices>[0],
  options?: Parameters<ReturnType<typeof client.santa_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSantaDevicesIdQueryKey>
  >({
    queryKey: getSantaDevicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .santa_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSantaDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.santa_devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSantaDevicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.santa_devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSantaDevicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIruPostureProvidersQueryKey(
  options?: Parameters<typeof client.iru_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['iru_posture_providers', '/iru_posture_providers', keyArgs] as const
}

export function getIruPostureProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.iru_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.iru_posture_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.iru_posture_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.iru_posture_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIruPostureProvidersQueryKey>
  >({
    queryKey: getIruPostureProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.iru_posture_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIruPostureProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.iru_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.iru_posture_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.iru_posture_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIruPostureProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.iru_posture_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIruPostureProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOktaAuthProvidersIdQueryKey(
  params: Parameters<typeof client.okta_auth_providers>[0],
) {
  return ['okta_auth_providers', '/okta_auth_providers/{id}', params] as const
}

export function getOktaAuthProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.okta_auth_providers>[0],
  options?: Parameters<ReturnType<typeof client.okta_auth_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOktaAuthProvidersIdQueryKey>
  >({
    queryKey: getOktaAuthProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .okta_auth_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOktaAuthProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.okta_auth_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOktaAuthProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.okta_auth_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOktaAuthProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDefenderDevicesDefenderDeviceQueryKey(
  params: Parameters<typeof client.defender_devices>[0],
) {
  return ['defender_devices', '/defender_devices/{defender_device}', params] as const
}

export function getDefenderDevicesDefenderDeviceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_devices>[0],
  options?: Parameters<ReturnType<typeof client.defender_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDefenderDevicesDefenderDeviceQueryKey>
  >({
    queryKey: getDefenderDevicesDefenderDeviceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .defender_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDefenderDevicesDefenderDevice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.defender_devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDefenderDevicesDefenderDeviceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.defender_devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDefenderDevicesDefenderDeviceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSophosPostureProvidersIdQueryKey(
  params: Parameters<typeof client.sophos_posture_providers>[0],
) {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', params] as const
}

export function getSophosPostureProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_posture_providers>[0],
  options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSophosPostureProvidersIdQueryKey>
  >({
    queryKey: getSophosPostureProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sophos_posture_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSophosPostureProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sophos_posture_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSophosPostureProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSophosPostureProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSophosPostureProvidersIdMutationKey() {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', 'PUT'] as const
}

export function getPutSophosPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sophos_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSophosPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sophos_posture_providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sophos_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSophosPostureProvidersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSophosPostureProvidersIdMutationKey() {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', 'DELETE'] as const
}

export function getDeleteSophosPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sophos_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSophosPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sophos_posture_providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sophos_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSophosPostureProvidersIdMutationOptions<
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

export function getPatchSophosPostureProvidersIdMutationKey() {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', 'PATCH'] as const
}

export function getPatchSophosPostureProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sophos_posture_providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSophosPostureProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sophos_posture_providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sophos_posture_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSophosPostureProvidersIdMutationOptions<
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

export function getPostSitesSiteIdGatewaysGatewayIdTokenRotateMutationKey() {
  return ['sites', '/sites/{site_id}/gateways/{gateway_id}/token/rotate', 'POST'] as const
}

export function getPostSitesSiteIdGatewaysGatewayIdTokenRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdGatewaysGatewayIdTokenRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .gateways(params2)
        .token.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSitesSiteIdGatewaysGatewayIdTokenRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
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
    const mutationDefaults = getPostSitesSiteIdGatewaysGatewayIdTokenRotateMutationOptions<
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

export function getPostSitesSiteIdGatewaysGatewayIdTokenMutationKey() {
  return ['sites', '/sites/{site_id}/gateways/{gateway_id}/token', 'POST'] as const
}

export function getPostSitesSiteIdGatewaysGatewayIdTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdGatewaysGatewayIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).gateways(params2).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSitesSiteIdGatewaysGatewayIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sites>[0],
  params2: () => Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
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
    const mutationDefaults = getPostSitesSiteIdGatewaysGatewayIdTokenMutationOptions<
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

export function getDefenderPostureProvidersQueryKey(
  options?: Parameters<typeof client.defender_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['defender_posture_providers', '/defender_posture_providers', keyArgs] as const
}

export function getDefenderPostureProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.defender_posture_providers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.defender_posture_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDefenderPostureProvidersQueryKey>
  >({
    queryKey: getDefenderPostureProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.defender_posture_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDefenderPostureProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.defender_posture_providers.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDefenderPostureProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.defender_posture_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDefenderPostureProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGoogleAuthProvidersIdQueryKey(
  params: Parameters<typeof client.google_auth_providers>[0],
) {
  return ['google_auth_providers', '/google_auth_providers/{id}', params] as const
}

export function getGoogleAuthProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.google_auth_providers>[0],
  options?: Parameters<ReturnType<typeof client.google_auth_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoogleAuthProvidersIdQueryKey>
  >({
    queryKey: getGoogleAuthProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .google_auth_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGoogleAuthProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.google_auth_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGoogleAuthProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.google_auth_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGoogleAuthProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
