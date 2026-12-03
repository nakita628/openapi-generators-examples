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

export function getHealthKey() {
  return ['health'] as const
}

export function getSchemasKey() {
  return ['schemas'] as const
}

export function getSelfServiceKey() {
  return ['self-service'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getWellKnownChangePasswordQueryKey() {
  return ['.well-known', '/.well-known/change-password'] as const
}

export function getWellKnownChangePasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['change-password']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownChangePasswordQueryKey>
  >({
    queryKey: getWellKnownChangePasswordQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['change-password'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownChangePasswordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['change-password']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellKnownChangePasswordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWellKnownOryWebauthnJsQueryKey() {
  return ['.well-known', '/.well-known/ory/webauthn.js'] as const
}

export function getWellKnownOryWebauthnJsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['ory']['webauthn.js']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownOryWebauthnJsQueryKey>
  >({
    queryKey: getWellKnownOryWebauthnJsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known'].ory['webauthn.js'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWellKnownOryWebauthnJs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellKnownOryWebauthnJsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['ory']['webauthn.js']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellKnownOryWebauthnJsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminCourierMessagesQueryKey(
  options?: Parameters<typeof client.admin.courier.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/courier/messages', keyArgs] as const
}

export function getAdminCourierMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.courier.messages.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.courier.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.courier.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCourierMessagesQueryKey>
  >({
    queryKey: getAdminCourierMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.courier.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminCourierMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.courier.messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminCourierMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.courier.messages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCourierMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminCourierMessagesIdQueryKey(
  params: Parameters<typeof client.admin.courier.messages>[0],
) {
  return ['admin', '/admin/courier/messages/{id}', params] as const
}

export function getAdminCourierMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.courier.messages>[0],
  options?: Parameters<ReturnType<typeof client.admin.courier.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCourierMessagesIdQueryKey>
  >({
    queryKey: getAdminCourierMessagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.courier
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminCourierMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.courier.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminCourierMessagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.courier.messages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCourierMessagesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminIdentitiesQueryKey(
  options?: Parameters<typeof client.admin.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities', keyArgs] as const
}

export function getAdminIdentitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.identities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIdentitiesQueryKey>
  >({
    queryKey: getAdminIdentitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIdentitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.identities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminIdentitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminIdentitiesMutationKey() {
  return ['admin', '/admin/identities', 'POST'] as const
}

export function getPostAdminIdentitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.identities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.identities.post>[0]
      options?: Parameters<typeof client.admin.identities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.identities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.identities.post>[0]
            options?: Parameters<typeof client.admin.identities.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminIdentitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAdminIdentitiesMutationKey() {
  return ['admin', '/admin/identities', 'PATCH'] as const
}

export function getPatchAdminIdentitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.identities.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.identities.patch>[0]
      options?: Parameters<typeof client.admin.identities.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.identities.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAdminIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.identities.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.identities.patch>[0]
            options?: Parameters<typeof client.admin.identities.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAdminIdentitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminIdentitiesByExternalExternalIDQueryKey(
  params: Parameters<typeof client.admin.identities.by.external>[0],
  options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities/by/external/{externalID}', params, keyArgs] as const
}

export function getAdminIdentitiesByExternalExternalIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.identities.by.external>[0],
  options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIdentitiesByExternalExternalIDQueryKey>
  >({
    queryKey: getAdminIdentitiesByExternalExternalIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.identities.by
        .external(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIdentitiesByExternalExternalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.identities.by.external>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIdentitiesByExternalExternalIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminIdentitiesByExternalExternalIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminIdentitiesIdQueryKey(
  params: Parameters<typeof client.admin.identities>[0],
  options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities/{id}', params, keyArgs] as const
}

export function getAdminIdentitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.identities>[0],
  options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIdentitiesIdQueryKey>
  >({
    queryKey: getAdminIdentitiesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .identities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIdentitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIdentitiesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminIdentitiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminIdentitiesIdMutationKey() {
  return ['admin', '/admin/identities/{id}', 'PUT'] as const
}

export function getPutAdminIdentitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.identities>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.identities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminIdentitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.identities(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminIdentitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.identities>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.identities>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminIdentitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminIdentitiesIdMutationKey() {
  return ['admin', '/admin/identities/{id}', 'DELETE'] as const
}

export function getDeleteAdminIdentitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.identities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.identities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminIdentitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.identities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminIdentitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.identities>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminIdentitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAdminIdentitiesIdMutationKey() {
  return ['admin', '/admin/identities/{id}', 'PATCH'] as const
}

export function getPatchAdminIdentitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.identities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.identities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminIdentitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.identities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAdminIdentitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.identities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.identities>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAdminIdentitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminIdentitiesIdCredentialsTypeMutationKey() {
  return ['admin', '/admin/identities/{id}/credentials/{type}', 'DELETE'] as const
}

export function getDeleteAdminIdentitiesIdCredentialsTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.identities>[0],
  params2: Parameters<ReturnType<typeof client.admin.identities>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminIdentitiesIdCredentialsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .identities(params)
        .credentials(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminIdentitiesIdCredentialsType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.identities>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.identities>['credentials']>['delete']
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
    const mutationDefaults = getDeleteAdminIdentitiesIdCredentialsTypeMutationOptions<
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

export function getAdminIdentitiesIdSessionsQueryKey(
  params: Parameters<typeof client.admin.identities>[0],
  options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities/{id}/sessions', params, keyArgs] as const
}

export function getAdminIdentitiesIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.identities>[0],
  options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIdentitiesIdSessionsQueryKey>
  >({
    queryKey: getAdminIdentitiesIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .identities(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIdentitiesIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIdentitiesIdSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminIdentitiesIdSessionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAdminIdentitiesIdSessionsMutationKey() {
  return ['admin', '/admin/identities/{id}/sessions', 'DELETE'] as const
}

export function getDeleteAdminIdentitiesIdSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminIdentitiesIdSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.identities(params).sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminIdentitiesIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.identities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.admin.identities>['sessions']['delete']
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
    const mutationDefaults = getDeleteAdminIdentitiesIdSessionsMutationOptions<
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

export function getPostAdminRecoveryCodeMutationKey() {
  return ['admin', '/admin/recovery/code', 'POST'] as const
}

export function getPostAdminRecoveryCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.recovery.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.recovery.code.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.recovery.code.post>[0]
      options?: Parameters<typeof client.admin.recovery.code.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecoveryCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.recovery.code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminRecoveryCode<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.recovery.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.recovery.code.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.recovery.code.post>[0]
            options?: Parameters<typeof client.admin.recovery.code.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRecoveryCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminRecoveryLinkMutationKey() {
  return ['admin', '/admin/recovery/link', 'POST'] as const
}

export function getPostAdminRecoveryLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.recovery.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.recovery.link.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.recovery.link.post>[0]
      options?: Parameters<typeof client.admin.recovery.link.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecoveryLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.recovery.link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminRecoveryLink<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.recovery.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.recovery.link.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.recovery.link.post>[0]
            options?: Parameters<typeof client.admin.recovery.link.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminRecoveryLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminSessionsQueryKey(
  options?: Parameters<typeof client.admin.sessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/sessions', keyArgs] as const
}

export function getAdminSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSessionsQueryKey>
  >({
    queryKey: getAdminSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminSessions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminSessionsMutationKey() {
  return ['admin', '/admin/sessions', 'POST'] as const
}

export function getPostAdminSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.sessions.post>[0]
      options?: Parameters<typeof client.admin.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.sessions.post>[0]
            options?: Parameters<typeof client.admin.sessions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminSessionsIdQueryKey(
  params: Parameters<typeof client.admin.sessions>[0],
  options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/sessions/{id}', params, keyArgs] as const
}

export function getAdminSessionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.sessions>[0],
  options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSessionsIdQueryKey>
  >({
    queryKey: getAdminSessionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminSessionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminSessionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSessionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAdminSessionsIdMutationKey() {
  return ['admin', '/admin/sessions/{id}', 'DELETE'] as const
}

export function getDeleteAdminSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.sessions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminSessionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAdminSessionsIdExtendMutationKey() {
  return ['admin', '/admin/sessions/{id}/extend', 'PATCH'] as const
}

export function getPatchAdminSessionsIdExtendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['extend']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['extend']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.sessions>['extend']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.sessions>['extend']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminSessionsIdExtendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.sessions(params).extend.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAdminSessionsIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['extend']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['extend']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.sessions>['extend']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.sessions>['extend']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAdminSessionsIdExtendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminTestLoginFlowsMutationKey() {
  return ['admin', '/admin/test-login-flows', 'POST'] as const
}

export function getPostAdminTestLoginFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['test-login-flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['test-login-flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['test-login-flows']['post']>[0]
      options?: Parameters<(typeof client.admin)['test-login-flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTestLoginFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['test-login-flows'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTestLoginFlows<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['test-login-flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['test-login-flows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin)['test-login-flows']['post']>[0]
            options?: Parameters<(typeof client.admin)['test-login-flows']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTestLoginFlowsMutationOptions<TError, TOnMutateResult>()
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

export function getSchemasQueryKey(options?: Parameters<typeof client.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schemas', '/schemas', keyArgs] as const
}

export function getSchemasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(options?: Parameters<typeof client.schemas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemasQueryKey>
  >({
    queryKey: getSchemasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schemas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchemasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchemasIdQueryKey(params: Parameters<typeof client.schemas>[0]) {
  return ['schemas', '/schemas/{id}', params] as const
}

export function getSchemasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schemas>[0],
  options?: Parameters<ReturnType<typeof client.schemas>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemasIdQueryKey>
  >({
    queryKey: getSchemasIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schemas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.schemas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemasIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemasIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceErrorsQueryKey(
  options: Parameters<(typeof client)['self-service']['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/errors', keyArgs] as const
}

export function getSelfServiceErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['self-service']['errors']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceErrorsQueryKey>
  >({
    queryKey: getSelfServiceErrorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].errors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceErrors<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceErrorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['errors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSelfServiceErrorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceFedCmParametersQueryKey() {
  return ['self-service', '/self-service/fed-cm/parameters'] as const
}

export function getSelfServiceFedCmParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['fed-cm']['parameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceFedCmParametersQueryKey>
  >({
    queryKey: getSelfServiceFedCmParametersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service']['fed-cm'].parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceFedCmParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceFedCmParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['fed-cm']['parameters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceFedCmParametersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfServiceFedCmTokenMutationKey() {
  return ['self-service', '/self-service/fed-cm/token', 'POST'] as const
}

export function getPostSelfServiceFedCmTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['fed-cm']['token']['post']>[0]
      options?: Parameters<(typeof client)['self-service']['fed-cm']['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfServiceFedCmTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service']['fed-cm'].token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfServiceFedCmToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['fed-cm']['token']['post']>[0]
            options?: Parameters<(typeof client)['self-service']['fed-cm']['token']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfServiceFedCmTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSelfServiceLoginMutationKey() {
  return ['self-service', '/self-service/login', 'POST'] as const
}

export function getPostSelfServiceLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['login']['post']>[0]
      options: Parameters<(typeof client)['self-service']['login']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfServiceLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfServiceLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['login']['post']>[0]
            options: Parameters<(typeof client)['self-service']['login']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfServiceLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfServiceLoginApiQueryKey(
  options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/login/api', keyArgs] as const
}

export function getSelfServiceLoginApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceLoginApiQueryKey>
  >({
    queryKey: getSelfServiceLoginApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].login.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceLoginApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceLoginApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceLoginApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceLoginBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/login/browser', keyArgs] as const
}

export function getSelfServiceLoginBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceLoginBrowserQueryKey>
  >({
    queryKey: getSelfServiceLoginBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].login.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceLoginBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceLoginBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceLoginBrowserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceLoginFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/login/flows', keyArgs] as const
}

export function getSelfServiceLoginFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceLoginFlowsQueryKey>
  >({
    queryKey: getSelfServiceLoginFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].login.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceLoginFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceLoginFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSelfServiceLoginFlowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSelfServiceLoginTestMutationKey() {
  return ['self-service', '/self-service/login/test', 'DELETE'] as const
}

export function getDeleteSelfServiceLoginTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['test']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['login']['test']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['self-service']['login']['test']['delete']>[0]
      options: Parameters<(typeof client)['self-service']['login']['test']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfServiceLoginTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].login.test.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfServiceLoginTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['test']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['test']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['self-service']['login']['test']['delete']>[0]
            options: Parameters<(typeof client)['self-service']['login']['test']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSelfServiceLoginTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfServiceLogoutQueryKey(
  options?: Parameters<(typeof client)['self-service']['logout']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/logout', keyArgs] as const
}

export function getSelfServiceLogoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['logout']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceLogoutQueryKey>
  >({
    queryKey: getSelfServiceLogoutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceLogout<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSelfServiceLogoutApiMutationKey() {
  return ['self-service', '/self-service/logout/api', 'DELETE'] as const
}

export function getDeleteSelfServiceLogoutApiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['api']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['logout']['api']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['logout']['api']['delete']>[0]
      options?: Parameters<(typeof client)['self-service']['logout']['api']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfServiceLogoutApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].logout.api.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSelfServiceLogoutApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['api']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['api']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['logout']['api']['delete']>[0]
            options?: Parameters<(typeof client)['self-service']['logout']['api']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSelfServiceLogoutApiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfServiceLogoutBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/logout/browser', keyArgs] as const
}

export function getSelfServiceLogoutBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceLogoutBrowserQueryKey>
  >({
    queryKey: getSelfServiceLogoutBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].logout.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceLogoutBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceLogoutBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceLogoutBrowserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfServiceRecoveryMutationKey() {
  return ['self-service', '/self-service/recovery', 'POST'] as const
}

export function getPostSelfServiceRecoveryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['recovery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['recovery']['post']>[0]
      options: Parameters<(typeof client)['self-service']['recovery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfServiceRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].recovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfServiceRecovery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['recovery']['post']>[0]
            options: Parameters<(typeof client)['self-service']['recovery']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfServiceRecoveryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfServiceRecoveryApiQueryKey() {
  return ['self-service', '/self-service/recovery/api'] as const
}

export function getSelfServiceRecoveryApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['recovery']['api']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceRecoveryApiQueryKey>
  >({
    queryKey: getSelfServiceRecoveryApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].recovery.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceRecoveryApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceRecoveryApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['api']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceRecoveryApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceRecoveryBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/recovery/browser', keyArgs] as const
}

export function getSelfServiceRecoveryBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceRecoveryBrowserQueryKey>
  >({
    queryKey: getSelfServiceRecoveryBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].recovery.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceRecoveryBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceRecoveryBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceRecoveryBrowserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceRecoveryFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/recovery/flows', keyArgs] as const
}

export function getSelfServiceRecoveryFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceRecoveryFlowsQueryKey>
  >({
    queryKey: getSelfServiceRecoveryFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].recovery.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceRecoveryFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceRecoveryFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSelfServiceRecoveryFlowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfServiceRegistrationMutationKey() {
  return ['self-service', '/self-service/registration', 'POST'] as const
}

export function getPostSelfServiceRegistrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['registration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['registration']['post']>[0]
      options: Parameters<(typeof client)['self-service']['registration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfServiceRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].registration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfServiceRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['registration']['post']>[0]
            options: Parameters<(typeof client)['self-service']['registration']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfServiceRegistrationMutationOptions<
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

export function getSelfServiceRegistrationApiQueryKey(
  options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/registration/api', keyArgs] as const
}

export function getSelfServiceRegistrationApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceRegistrationApiQueryKey>
  >({
    queryKey: getSelfServiceRegistrationApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].registration.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceRegistrationApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceRegistrationApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceRegistrationApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceRegistrationBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/registration/browser', keyArgs] as const
}

export function getSelfServiceRegistrationBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceRegistrationBrowserQueryKey>
  >({
    queryKey: getSelfServiceRegistrationBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].registration.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceRegistrationBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceRegistrationBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfServiceRegistrationBrowserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfServiceRegistrationFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/registration/flows', keyArgs] as const
}

export function getSelfServiceRegistrationFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceRegistrationFlowsQueryKey>
  >({
    queryKey: getSelfServiceRegistrationFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].registration.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceRegistrationFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceRegistrationFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSelfServiceRegistrationFlowsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSelfServiceSettingsMutationKey() {
  return ['self-service', '/self-service/settings', 'POST'] as const
}

export function getPostSelfServiceSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['settings']['post']>[0]
      options: Parameters<(typeof client)['self-service']['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfServiceSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfServiceSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['settings']['post']>[0]
            options: Parameters<(typeof client)['self-service']['settings']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfServiceSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSelfServiceSettingsApiQueryKey(
  options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/settings/api', keyArgs] as const
}

export function getSelfServiceSettingsApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceSettingsApiQueryKey>
  >({
    queryKey: getSelfServiceSettingsApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].settings.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceSettingsApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceSettingsApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceSettingsApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceSettingsBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/settings/browser', keyArgs] as const
}

export function getSelfServiceSettingsBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceSettingsBrowserQueryKey>
  >({
    queryKey: getSelfServiceSettingsBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].settings.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceSettingsBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceSettingsBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceSettingsBrowserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceSettingsFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/settings/flows', keyArgs] as const
}

export function getSelfServiceSettingsFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceSettingsFlowsQueryKey>
  >({
    queryKey: getSelfServiceSettingsFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].settings.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceSettingsFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceSettingsFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSelfServiceSettingsFlowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSelfServiceVerificationMutationKey() {
  return ['self-service', '/self-service/verification', 'POST'] as const
}

export function getPostSelfServiceVerificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['verification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['self-service']['verification']['post']>[0]
      options: Parameters<(typeof client)['self-service']['verification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfServiceVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['self-service'].verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSelfServiceVerification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['self-service']['verification']['post']>[0]
            options: Parameters<(typeof client)['self-service']['verification']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelfServiceVerificationMutationOptions<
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

export function getSelfServiceVerificationApiQueryKey(
  options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/verification/api', keyArgs] as const
}

export function getSelfServiceVerificationApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceVerificationApiQueryKey>
  >({
    queryKey: getSelfServiceVerificationApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].verification.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceVerificationApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceVerificationApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelfServiceVerificationApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSelfServiceVerificationBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/verification/browser', keyArgs] as const
}

export function getSelfServiceVerificationBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceVerificationBrowserQueryKey>
  >({
    queryKey: getSelfServiceVerificationBrowserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].verification.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceVerificationBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceVerificationBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSelfServiceVerificationBrowserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSelfServiceVerificationFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/verification/flows', keyArgs] as const
}

export function getSelfServiceVerificationFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelfServiceVerificationFlowsQueryKey>
  >({
    queryKey: getSelfServiceVerificationFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['self-service'].verification.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSelfServiceVerificationFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelfServiceVerificationFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSelfServiceVerificationFlowsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSessionsQueryKey(options?: Parameters<typeof client.sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions', keyArgs] as const
}

export function getSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsQueryKey>
  >({
    queryKey: getSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSessionsMutationKey() {
  return ['sessions', '/sessions', 'DELETE'] as const
}

export function getDeleteSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sessions.delete>[0]
      options?: Parameters<typeof client.sessions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sessions.delete>[0]
            options?: Parameters<typeof client.sessions.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSessionsTokenExchangeQueryKey(
  options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/token-exchange', keyArgs] as const
}

export function getSessionsTokenExchangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsTokenExchangeQueryKey>
  >({
    queryKey: getSessionsTokenExchangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions['token-exchange'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSessionsTokenExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsTokenExchangeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSessionsTokenExchangeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSessionsWhoamiQueryKey(
  options?: Parameters<typeof client.sessions.whoami.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/whoami', keyArgs] as const
}

export function getSessionsWhoamiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.whoami.get>>['error'], null>,
>(options?: Parameters<typeof client.sessions.whoami.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsWhoamiQueryKey>
  >({
    queryKey: getSessionsWhoamiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSessionsWhoami<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.whoami.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsWhoamiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.whoami.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionsWhoamiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSessionsIdMutationKey() {
  return ['sessions', '/sessions/{id}', 'DELETE'] as const
}

export function getDeleteSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSessionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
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
