import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getAdminKey() {
  return ['admin'] as const
}

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getUserinfoKey() {
  return ['userinfo'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getWellKnownJwksJsonQueryKey() {
  return ['.well-known', '/.well-known/jwks.json'] as const
}

export function getWellKnownJwksJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownJwksJsonQueryKey>
  >({
    queryKey: getWellKnownJwksJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['jwks.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownJwksJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWellKnownOpenidConfigurationQueryKey() {
  return ['.well-known', '/.well-known/openid-configuration'] as const
}

export function getWellKnownOpenidConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownOpenidConfigurationQueryKey>
  >({
    queryKey: getWellKnownOpenidConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['openid-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownOpenidConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownOpenidConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminClientsQueryKey(options?: Parameters<typeof client.admin.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/clients', keyArgs] as const
}

export function getAdminClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminClientsQueryKey>
  >({
    queryKey: getAdminClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminClients<
  TData = Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.clients.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.clients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminClientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminClientsMutationKey() {
  return ['admin', '/admin/clients', 'POST'] as const
}

export function getPostAdminClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.clients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.clients.post>[0]
      options?: Parameters<typeof client.admin.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.clients.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.clients.post>[0]
            options?: Parameters<typeof client.admin.clients.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminClientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminClientsIdQueryKey(params: Parameters<typeof client.admin.clients>[0]) {
  return ['admin', '/admin/clients/{id}', params] as const
}

export function getAdminClientsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.clients>[0],
  options?: Parameters<ReturnType<typeof client.admin.clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminClientsIdQueryKey>
  >({
    queryKey: getAdminClientsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminClientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminClientsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.clients>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminClientsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminClientsIdMutationKey() {
  return ['admin', '/admin/clients/{id}', 'PUT'] as const
}

export function getPutAdminClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.clients>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminClientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminClientsIdMutationKey() {
  return ['admin', '/admin/clients/{id}', 'DELETE'] as const
}

export function getDeleteAdminClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.clients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.clients>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminClientsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAdminClientsIdMutationKey() {
  return ['admin', '/admin/clients/{id}', 'PATCH'] as const
}

export function getPatchAdminClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.clients>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.clients>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.clients(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAdminClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.clients>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.clients>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAdminClientsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAdminClientsIdLifespansMutationKey() {
  return ['admin', '/admin/clients/{id}/lifespans', 'PUT'] as const
}

export function getPutAdminClientsIdLifespansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminClientsIdLifespansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.clients(params).lifespans.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminClientsIdLifespans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.clients>['lifespans']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.clients>['lifespans']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminClientsIdLifespansMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminClientsIdSecretsRotateMutationKey() {
  return ['admin', '/admin/clients/{id}/secrets/rotate', 'POST'] as const
}

export function getPostAdminClientsIdSecretsRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminClientsIdSecretsRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.clients(params).secrets.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminClientsIdSecretsRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['post']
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
    const mutationDefaults = getPostAdminClientsIdSecretsRotateMutationOptions<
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

export function getDeleteAdminClientsIdSecretsRotateMutationKey() {
  return ['admin', '/admin/clients/{id}/secrets/rotate', 'DELETE'] as const
}

export function getDeleteAdminClientsIdSecretsRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminClientsIdSecretsRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .clients(params)
        .secrets.rotate.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminClientsIdSecretsRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.clients>['secrets']['rotate']['delete']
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
    const mutationDefaults = getDeleteAdminClientsIdSecretsRotateMutationOptions<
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

export function getAdminKeysSetQueryKey(params: Parameters<typeof client.admin.keys>[0]) {
  return ['admin', '/admin/keys/{set}', params] as const
}

export function getAdminKeysSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admin.keys>[0],
  options?: Parameters<ReturnType<typeof client.admin.keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminKeysSetQueryKey>
  >({
    queryKey: getAdminKeysSetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminKeysSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminKeysSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminKeysSetQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminKeysSetMutationKey() {
  return ['admin', '/admin/keys/{set}', 'PUT'] as const
}

export function getPutAdminKeysSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminKeysSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminKeysSet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.keys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.keys>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminKeysSetMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminKeysSetMutationKey() {
  return ['admin', '/admin/keys/{set}', 'POST'] as const
}

export function getPostAdminKeysSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.keys>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.keys>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminKeysSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.keys(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminKeysSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.keys>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.keys>['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.keys>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminKeysSetMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminKeysSetMutationKey() {
  return ['admin', '/admin/keys/{set}', 'DELETE'] as const
}

export function getDeleteAdminKeysSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminKeysSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminKeysSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.keys>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminKeysSetMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminKeysSetKidQueryKey(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
) {
  return ['admin', '/admin/keys/{set}/{kid}', params, params2] as const
}

export function getAdminKeysSetKidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminKeysSetKidQueryKey>
  >({
    queryKey: getAdminKeysSetKidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .keys(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminKeysSetKid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminKeysSetKidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminKeysSetKidQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminKeysSetKidMutationKey() {
  return ['admin', '/admin/keys/{set}/{kid}', 'PUT'] as const
}

export function getPutAdminKeysSetKidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminKeysSetKidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.keys(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminKeysSetKid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminKeysSetKidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAdminKeysSetKidMutationKey() {
  return ['admin', '/admin/keys/{set}/{kid}', 'DELETE'] as const
}

export function getDeleteAdminKeysSetKidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.keys>[0],
  params2: Parameters<ReturnType<typeof client.admin.keys>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminKeysSetKidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.keys(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminKeysSetKid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.keys>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.admin.keys>>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminKeysSetKidMutationOptions<TError, TOnMutateResult>(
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

export function getAdminOauth2AuthRequestsConsentQueryKey(
  options: Parameters<typeof client.admin.oauth2.auth.requests.consent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/requests/consent', keyArgs] as const
}

export function getAdminOauth2AuthRequestsConsentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.admin.oauth2.auth.requests.consent.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOauth2AuthRequestsConsentQueryKey>
  >({
    queryKey: getAdminOauth2AuthRequestsConsentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.consent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminOauth2AuthRequestsConsent<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminOauth2AuthRequestsConsentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.oauth2.auth.requests.consent.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdminOauth2AuthRequestsConsentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminOauth2AuthRequestsConsentAcceptMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/consent/accept', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsConsentAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsConsentAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.consent.accept.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsConsentAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.accept.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.consent.accept.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsConsentAcceptMutationOptions<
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

export function getPutAdminOauth2AuthRequestsConsentRejectMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/consent/reject', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsConsentRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsConsentRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.consent.reject.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsConsentReject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.consent.reject.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.consent.reject.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsConsentRejectMutationOptions<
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

export function getPutAdminOauth2AuthRequestsDeviceAcceptMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/device/accept', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsDeviceAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsDeviceAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.device.accept.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsDeviceAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.device.accept.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.device.accept.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsDeviceAcceptMutationOptions<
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

export function getAdminOauth2AuthRequestsLoginQueryKey(
  options: Parameters<typeof client.admin.oauth2.auth.requests.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/requests/login', keyArgs] as const
}

export function getAdminOauth2AuthRequestsLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.admin.oauth2.auth.requests.login.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOauth2AuthRequestsLoginQueryKey>
  >({
    queryKey: getAdminOauth2AuthRequestsLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.login.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminOauth2AuthRequestsLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminOauth2AuthRequestsLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.oauth2.auth.requests.login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdminOauth2AuthRequestsLoginQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminOauth2AuthRequestsLoginAcceptMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/login/accept', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsLoginAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsLoginAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.login.accept.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsLoginAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.accept.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.login.accept.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsLoginAcceptMutationOptions<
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

export function getPutAdminOauth2AuthRequestsLoginRejectMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/login/reject', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsLoginRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsLoginRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.login.reject.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsLoginReject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.login.reject.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.login.reject.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsLoginRejectMutationOptions<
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

export function getAdminOauth2AuthRequestsLogoutQueryKey(
  options: Parameters<typeof client.admin.oauth2.auth.requests.logout.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/requests/logout', keyArgs] as const
}

export function getAdminOauth2AuthRequestsLogoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.admin.oauth2.auth.requests.logout.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOauth2AuthRequestsLogoutQueryKey>
  >({
    queryKey: getAdminOauth2AuthRequestsLogoutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.logout.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminOauth2AuthRequestsLogout<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminOauth2AuthRequestsLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.oauth2.auth.requests.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdminOauth2AuthRequestsLogoutQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminOauth2AuthRequestsLogoutAcceptMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/logout/accept', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsLogoutAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsLogoutAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.logout.accept.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsLogoutAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.accept.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.logout.accept.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsLogoutAcceptMutationOptions<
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

export function getPutAdminOauth2AuthRequestsLogoutRejectMutationKey() {
  return ['admin', '/admin/oauth2/auth/requests/logout/reject', 'PUT'] as const
}

export function getPutAdminOauth2AuthRequestsLogoutRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[0]
      options: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauth2AuthRequestsLogoutRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.requests.logout.reject.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauth2AuthRequestsLogoutReject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.requests.logout.reject.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[0]
            options: Parameters<typeof client.admin.oauth2.auth.requests.logout.reject.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminOauth2AuthRequestsLogoutRejectMutationOptions<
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

export function getAdminOauth2AuthSessionsConsentQueryKey(
  options: Parameters<typeof client.admin.oauth2.auth.sessions.consent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth2/auth/sessions/consent', keyArgs] as const
}

export function getAdminOauth2AuthSessionsConsentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.admin.oauth2.auth.sessions.consent.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOauth2AuthSessionsConsentQueryKey>
  >({
    queryKey: getAdminOauth2AuthSessionsConsentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.oauth2.auth.sessions.consent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminOauth2AuthSessionsConsent<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminOauth2AuthSessionsConsentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.oauth2.auth.sessions.consent.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdminOauth2AuthSessionsConsentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAdminOauth2AuthSessionsConsentMutationKey() {
  return ['admin', '/admin/oauth2/auth/sessions/consent', 'DELETE'] as const
}

export function getDeleteAdminOauth2AuthSessionsConsentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[0]
      options?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOauth2AuthSessionsConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.sessions.consent.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminOauth2AuthSessionsConsent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.consent.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[0]
            options?: Parameters<typeof client.admin.oauth2.auth.sessions.consent.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminOauth2AuthSessionsConsentMutationOptions<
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

export function getDeleteAdminOauth2AuthSessionsLoginMutationKey() {
  return ['admin', '/admin/oauth2/auth/sessions/login', 'DELETE'] as const
}

export function getDeleteAdminOauth2AuthSessionsLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[0]
      options?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOauth2AuthSessionsLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.auth.sessions.login.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminOauth2AuthSessionsLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.auth.sessions.login.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[0]
            options?: Parameters<typeof client.admin.oauth2.auth.sessions.login.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminOauth2AuthSessionsLoginMutationOptions<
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

export function getPostAdminOauth2IntrospectMutationKey() {
  return ['admin', '/admin/oauth2/introspect', 'POST'] as const
}

export function getPostAdminOauth2IntrospectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth2.introspect.post>[0]
      options?: Parameters<typeof client.admin.oauth2.introspect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOauth2IntrospectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.introspect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminOauth2Introspect<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.introspect.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth2.introspect.post>[0]
            options?: Parameters<typeof client.admin.oauth2.introspect.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminOauth2IntrospectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminOauth2TokensMutationKey() {
  return ['admin', '/admin/oauth2/tokens', 'DELETE'] as const
}

export function getDeleteAdminOauth2TokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.oauth2.tokens.delete>[0]
      options: Parameters<typeof client.admin.oauth2.tokens.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOauth2TokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth2.tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminOauth2Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth2.tokens.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.oauth2.tokens.delete>[0]
            options: Parameters<typeof client.admin.oauth2.tokens.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminOauth2TokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminTrustGrantsJwtBearerIssuersQueryKey(
  options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers', keyArgs] as const
}

export function getAdminTrustGrantsJwtBearerIssuersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTrustGrantsJwtBearerIssuersQueryKey>
  >({
    queryKey: getAdminTrustGrantsJwtBearerIssuersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.trust.grants['jwt-bearer'].issuers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminTrustGrantsJwtBearerIssuers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminTrustGrantsJwtBearerIssuersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminTrustGrantsJwtBearerIssuersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAdminTrustGrantsJwtBearerIssuersMutationKey() {
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers', 'POST'] as const
}

export function getPostAdminTrustGrantsJwtBearerIssuersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[0]
      options?: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTrustGrantsJwtBearerIssuersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.trust.grants['jwt-bearer'].issuers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTrustGrantsJwtBearerIssuers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']>[0]
            options?: Parameters<
              (typeof client.admin.trust.grants)['jwt-bearer']['issuers']['post']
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
    const mutationDefaults = getPostAdminTrustGrantsJwtBearerIssuersMutationOptions<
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

export function getAdminTrustGrantsJwtBearerIssuersIdQueryKey(
  params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
) {
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers/{id}', params] as const
}

export function getAdminTrustGrantsJwtBearerIssuersIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
  options?: Parameters<
    ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTrustGrantsJwtBearerIssuersIdQueryKey>
  >({
    queryKey: getAdminTrustGrantsJwtBearerIssuersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.trust.grants['jwt-bearer']
        .issuers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminTrustGrantsJwtBearerIssuersId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminTrustGrantsJwtBearerIssuersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminTrustGrantsJwtBearerIssuersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAdminTrustGrantsJwtBearerIssuersIdMutationKey() {
  return ['admin', '/admin/trust/grants/jwt-bearer/issuers/{id}', 'DELETE'] as const
}

export function getDeleteAdminTrustGrantsJwtBearerIssuersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminTrustGrantsJwtBearerIssuersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.trust.grants['jwt-bearer']
        .issuers(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminTrustGrantsJwtBearerIssuersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.admin.trust.grants)['jwt-bearer']['issuers']>['delete']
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
    const mutationDefaults = getDeleteAdminTrustGrantsJwtBearerIssuersIdMutationOptions<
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

export function getPostCredentialsMutationKey() {
  return ['credentials', '/credentials', 'POST'] as const
}

export function getPostCredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credentials.post>[0]
      options?: Parameters<typeof client.credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.credentials.post>[0]
            options?: Parameters<typeof client.credentials.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCredentialsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHealthAliveQueryKey() {
  return ['health', '/health/alive'] as const
}

export function getHealthAliveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(options?: Parameters<typeof client.health.alive.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthAliveQueryKey>
  >({
    queryKey: getHealthAliveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.alive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthAliveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthAliveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.health.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthReadyQueryKey>
  >({
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOauth2AuthQueryKey() {
  return ['oauth2', '/oauth2/auth'] as const
}

export function getOauth2AuthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth2.auth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2AuthQueryKey>
  >({
    queryKey: getOauth2AuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauth2Auth<
  TData = Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.auth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.auth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauth2AuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.auth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauth2AuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauth2DeviceAuthMutationKey() {
  return ['oauth2', '/oauth2/device/auth', 'POST'] as const
}

export function getPostOauth2DeviceAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.auth.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth2.device.auth.post>[0]
      options?: Parameters<typeof client.oauth2.device.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2DeviceAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.device.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2DeviceAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.device.auth.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth2.device.auth.post>[0]
            options?: Parameters<typeof client.oauth2.device.auth.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauth2DeviceAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauth2DeviceVerifyQueryKey() {
  return ['oauth2', '/oauth2/device/verify'] as const
}

export function getOauth2DeviceVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.device.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth2.device.verify.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2DeviceVerifyQueryKey>
  >({
    queryKey: getOauth2DeviceVerifyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2.device.verify.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauth2DeviceVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.device.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.verify.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.device.verify.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauth2DeviceVerifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.device.verify.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauth2DeviceVerifyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauth2RegisterMutationKey() {
  return ['oauth2', '/oauth2/register', 'POST'] as const
}

export function getPostOauth2RegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.register.post>[0]
      options?: Parameters<typeof client.oauth2.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2RegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2Register<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.register.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.register.post>[0]
            options?: Parameters<typeof client.oauth2.register.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauth2RegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauth2RegisterIdQueryKey(params: Parameters<typeof client.oauth2.register>[0]) {
  return ['oauth2', '/oauth2/register/{id}', params] as const
}

export function getOauth2RegisterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2.register>[0],
  options?: Parameters<ReturnType<typeof client.oauth2.register>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2RegisterIdQueryKey>
  >({
    queryKey: getOauth2RegisterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2
        .register(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOauth2RegisterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.oauth2.register>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauth2RegisterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth2.register>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauth2RegisterIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutOauth2RegisterIdMutationKey() {
  return ['oauth2', '/oauth2/register/{id}', 'PUT'] as const
}

export function getPutOauth2RegisterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth2.register>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.oauth2.register>['put']>[0]
      options?: Parameters<ReturnType<typeof client.oauth2.register>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOauth2RegisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.register(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOauth2RegisterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.oauth2.register>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.oauth2.register>['put']>[0]
            options?: Parameters<ReturnType<typeof client.oauth2.register>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOauth2RegisterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOauth2RegisterIdMutationKey() {
  return ['oauth2', '/oauth2/register/{id}', 'DELETE'] as const
}

export function getDeleteOauth2RegisterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth2.register>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOauth2RegisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.register(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOauth2RegisterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.oauth2.register>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth2.register>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.oauth2.register>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOauth2RegisterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauth2RevokeMutationKey() {
  return ['oauth2', '/oauth2/revoke', 'POST'] as const
}

export function getPostOauth2RevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.revoke.post>[0]
      options?: Parameters<typeof client.oauth2.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2RevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2Revoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.revoke.post>[0]
            options?: Parameters<typeof client.oauth2.revoke.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauth2RevokeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauth2SessionsLogoutQueryKey() {
  return ['oauth2', '/oauth2/sessions/logout'] as const
}

export function getOauth2SessionsLogoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth2.sessions.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2SessionsLogoutQueryKey>
  >({
    queryKey: getOauth2SessionsLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2.sessions.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauth2SessionsLogout<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth2.sessions.logout.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauth2SessionsLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.sessions.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauth2SessionsLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauth2TokenMutationKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function getPostOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserinfoQueryKey() {
  return ['userinfo', '/userinfo'] as const
}

export function getUserinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.userinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserinfoQueryKey>
  >({
    queryKey: getUserinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.userinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserinfo<
  TData = Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.userinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
