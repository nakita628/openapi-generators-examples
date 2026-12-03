import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useWellKnownChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownChangePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['change-password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellKnownChangePasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellKnownChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownChangePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['change-password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellKnownChangePasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useWellKnownOryWebauthnJs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownOryWebauthnJsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['ory']['webauthn.js']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellKnownOryWebauthnJsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellKnownOryWebauthnJs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownOryWebauthnJsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['ory']['webauthn.js']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellKnownOryWebauthnJsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAdminCourierMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.courier.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCourierMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.courier.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminCourierMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminCourierMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.courier.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCourierMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.courier.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminCourierMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAdminCourierMessagesId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCourierMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.courier.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminCourierMessagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminCourierMessagesId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminCourierMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.courier.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminCourierMessagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useAdminIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostAdminIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.identities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.identities.post>[0]
          options?: Parameters<typeof client.admin.identities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminIdentitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchAdminIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.identities.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.identities.patch>[0]
          options?: Parameters<typeof client.admin.identities.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminIdentitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAdminIdentitiesByExternalExternalID<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesByExternalExternalIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminIdentitiesByExternalExternalIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminIdentitiesByExternalExternalID<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesByExternalExternalIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminIdentitiesByExternalExternalIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useAdminIdentitiesId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminIdentitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminIdentitiesId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminIdentitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutAdminIdentitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminIdentitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAdminIdentitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminIdentitiesIdMutationOptions<TError, TOnMutateResult>(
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

export function usePatchAdminIdentitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminIdentitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAdminIdentitiesIdCredentialsType<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminIdentitiesIdCredentialsTypeMutationOptions<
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

export function useAdminIdentitiesIdSessions<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminIdentitiesIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminIdentitiesIdSessions<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminIdentitiesIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminIdentitiesIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteAdminIdentitiesIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminIdentitiesIdSessionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAdminRecoveryCode<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.recovery.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminRecoveryCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAdminRecoveryLink<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.recovery.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminRecoveryLinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAdminSessions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminSessions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostAdminSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.sessions.post>[0]
          options?: Parameters<typeof client.admin.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useAdminSessionsId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSessionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminSessionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminSessionsId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSessionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminSessionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteAdminSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminSessionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchAdminSessionsIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['extend']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminSessionsIdExtendMutationOptions<TError, TOnMutateResult>(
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

export function usePostAdminTestLoginFlows<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['test-login-flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTestLoginFlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthAliveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthAliveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthAliveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthAliveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSchemasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schemas>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchemasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schemas>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceErrors<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSelfServiceErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceErrors<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSelfServiceErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceFedCmParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceFedCmParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['fed-cm']['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceFedCmParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceFedCmParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceFedCmParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['fed-cm']['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceFedCmParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSelfServiceFedCmToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfServiceFedCmTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSelfServiceLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfServiceLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceLoginApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLoginApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceLoginApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceLoginApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLoginApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceLoginApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceLoginBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLoginBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceLoginBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceLoginBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLoginBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceLoginBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceLoginFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLoginFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSelfServiceLoginFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceLoginFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLoginFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSelfServiceLoginFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteSelfServiceLoginTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['login']['test']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSelfServiceLoginTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceLogout<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceLogout<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteSelfServiceLogoutApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['api']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSelfServiceLogoutApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceLogoutBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLogoutBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceLogoutBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceLogoutBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceLogoutBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceLogoutBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSelfServiceRecovery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfServiceRecoveryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceRecoveryApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRecoveryApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceRecoveryApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceRecoveryApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRecoveryApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceRecoveryApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceRecoveryBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRecoveryBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceRecoveryBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceRecoveryBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRecoveryBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceRecoveryBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceRecoveryFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRecoveryFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSelfServiceRecoveryFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceRecoveryFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRecoveryFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSelfServiceRecoveryFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSelfServiceRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfServiceRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceRegistrationApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRegistrationApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceRegistrationApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceRegistrationApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRegistrationApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceRegistrationApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceRegistrationBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRegistrationBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSelfServiceRegistrationBrowserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSelfServiceRegistrationBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRegistrationBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSelfServiceRegistrationBrowserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSelfServiceRegistrationFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRegistrationFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSelfServiceRegistrationFlowsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSelfServiceRegistrationFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceRegistrationFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSelfServiceRegistrationFlowsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostSelfServiceSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfServiceSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceSettingsApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceSettingsApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceSettingsApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceSettingsApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceSettingsApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceSettingsApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceSettingsBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceSettingsBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceSettingsBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceSettingsBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceSettingsBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceSettingsBrowserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceSettingsFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceSettingsFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSelfServiceSettingsFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceSettingsFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceSettingsFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSelfServiceSettingsFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSelfServiceVerification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelfServiceVerificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSelfServiceVerificationApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceVerificationApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSelfServiceVerificationApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelfServiceVerificationApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceVerificationApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSelfServiceVerificationApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSelfServiceVerificationBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceVerificationBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSelfServiceVerificationBrowserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSelfServiceVerificationBrowser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceVerificationBrowserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSelfServiceVerificationBrowserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSelfServiceVerificationFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceVerificationFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSelfServiceVerificationFlowsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSelfServiceVerificationFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelfServiceVerificationFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSelfServiceVerificationFlowsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.sessions.delete>[0]
          options?: Parameters<typeof client.sessions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSessionsTokenExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsTokenExchangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSessionsTokenExchangeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionsTokenExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsTokenExchangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSessionsTokenExchangeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSessionsWhoami<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsWhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionsWhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionsWhoami<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsWhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionsWhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
