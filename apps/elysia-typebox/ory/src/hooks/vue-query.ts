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

export function getWellKnownChangePasswordQueryOptions(
  options?: Parameters<(typeof client)['.well-known']['change-password']['get']>[0],
) {
  return {
    queryKey: getWellKnownChangePasswordQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known']['change-password'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['change-password']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWellKnownChangePasswordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['change-password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellKnownChangePasswordQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known']['change-password'].get({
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

export function getWellKnownOryWebauthnJsQueryKey() {
  return ['.well-known', '/.well-known/ory/webauthn.js'] as const
}

export function getWellKnownOryWebauthnJsQueryOptions(
  options?: Parameters<(typeof client)['.well-known']['ory']['webauthn.js']['get']>[0],
) {
  return {
    queryKey: getWellKnownOryWebauthnJsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['.well-known'].ory['webauthn.js'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['.well-known']['ory']['webauthn.js']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWellKnownOryWebauthnJsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['ory']['webauthn.js']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellKnownOryWebauthnJsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['.well-known'].ory['webauthn.js'].get({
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

export function getAdminCourierMessagesQueryKey(
  options?: Parameters<typeof client.admin.courier.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/courier/messages', keyArgs] as const
}

export function getAdminCourierMessagesQueryOptions(
  options?: Parameters<typeof client.admin.courier.messages.get>[0],
) {
  return {
    queryKey: getAdminCourierMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.courier.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.courier.messages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminCourierMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.courier.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminCourierMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.courier.messages.get({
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

export function getAdminCourierMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.courier.messages>[0]>,
) {
  return ['admin', '/admin/courier/messages/{id}', toValue(params)] as const
}

export function getAdminCourierMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.courier.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.courier.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminCourierMessagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.courier
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.courier.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.courier.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminCourierMessagesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminCourierMessagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.courier
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getAdminIdentitiesQueryOptions(
  options?: Parameters<typeof client.admin.identities.get>[0],
) {
  return {
    queryKey: getAdminIdentitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.identities.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminIdentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminIdentitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.identities.get({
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities.by.external>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities/by/external/{externalID}', toValue(params), keyArgs] as const
}

export function getAdminIdentitiesByExternalExternalIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities.by.external>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.identities.by.external>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminIdentitiesByExternalExternalIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.identities.by
        .external(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities.by.external>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities.by.external>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIdentitiesByExternalExternalIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdminIdentitiesByExternalExternalIDQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.identities.by
          .external(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminIdentitiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities/{id}', toValue(params), keyArgs] as const
}

export function getAdminIdentitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminIdentitiesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .identities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIdentitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.identities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminIdentitiesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .identities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>) {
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
      const { data, error } = await client.admin.identities(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>) {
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
      const { data, error } = await client.admin.identities(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>) {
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
      const { data, error } = await client.admin.identities(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.identities>['credentials']>[0]
  >,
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
        .identities(toValue(params))
        .credentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.identities>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/identities/{id}/sessions', toValue(params), keyArgs] as const
}

export function getAdminIdentitiesIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.identities>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminIdentitiesIdSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .identities(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.identities>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIdentitiesIdSessionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdminIdentitiesIdSessionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .identities(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>) {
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
      const { data, error } = await client.admin
        .identities(toValue(params))
        .sessions.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdminSessionsQueryOptions(
  options?: Parameters<typeof client.admin.sessions.get>[0],
) {
  return {
    queryKey: getAdminSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminSessions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.sessions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.sessions.post>[0]
            options?: Parameters<typeof client.admin.sessions.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/sessions/{id}', toValue(params), keyArgs] as const
}

export function getAdminSessionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminSessionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminSessionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminSessionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>) {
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
      const { data, error } = await client.admin.sessions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>) {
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
      const { data, error } = await client.admin
        .sessions(toValue(params))
        .extend.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getHealthAliveQueryOptions(
  options?: Parameters<typeof client.health.alive.get>[0],
) {
  return {
    queryKey: getHealthAliveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.alive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthAliveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthAliveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.alive.get({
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

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions(
  options?: Parameters<typeof client.health.ready.get>[0],
) {
  return {
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.ready.get({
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

export function getSchemasQueryKey(options?: Parameters<typeof client.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schemas', '/schemas', keyArgs] as const
}

export function getSchemasQueryOptions(options?: Parameters<typeof client.schemas.get>[0]) {
  return {
    queryKey: getSchemasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schemas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
          ReturnType<typeof getSchemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchemasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schemas.get({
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

export function getSchemasIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schemas>[0]>,
) {
  return ['schemas', '/schemas/{id}', toValue(params)] as const
}

export function getSchemasIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schemas>[0]>,
  options?: Parameters<ReturnType<typeof client.schemas>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchemasIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schemas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schemas>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemasIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchemasIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schemas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfServiceErrorsQueryKey(
  options: Parameters<(typeof client)['self-service']['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/errors', keyArgs] as const
}

export function getSelfServiceErrorsQueryOptions(
  options: Parameters<(typeof client)['self-service']['errors']['get']>[0],
) {
  return {
    queryKey: getSelfServiceErrorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].errors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['errors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceErrorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].errors.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfServiceFedCmParametersQueryKey() {
  return ['self-service', '/self-service/fed-cm/parameters'] as const
}

export function getSelfServiceFedCmParametersQueryOptions(
  options?: Parameters<(typeof client)['self-service']['fed-cm']['parameters']['get']>[0],
) {
  return {
    queryKey: getSelfServiceFedCmParametersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service']['fed-cm'].parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['fed-cm']['parameters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceFedCmParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['fed-cm']['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceFedCmParametersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service']['fed-cm'].parameters.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceLoginApiQueryOptions(
  options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0],
) {
  return {
    queryKey: getSelfServiceLoginApiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].login.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['api']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceLoginApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceLoginApiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].login.api.get({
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

export function getSelfServiceLoginBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/login/browser', keyArgs] as const
}

export function getSelfServiceLoginBrowserQueryOptions(
  options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0],
) {
  return {
    queryKey: getSelfServiceLoginBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].login.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['browser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceLoginBrowserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['login']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceLoginBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].login.browser.get({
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

export function getSelfServiceLoginFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/login/flows', keyArgs] as const
}

export function getSelfServiceLoginFlowsQueryOptions(
  options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0],
) {
  return {
    queryKey: getSelfServiceLoginFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].login.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['login']['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceLoginFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['login']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceLoginFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].login.flows.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceLogoutQueryOptions(
  options?: Parameters<(typeof client)['self-service']['logout']['get']>[0],
) {
  return {
    queryKey: getSelfServiceLogoutQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceLogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceLogoutQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].logout.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceLogoutBrowserQueryOptions(
  options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0],
) {
  return {
    queryKey: getSelfServiceLogoutBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].logout.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['logout']['browser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceLogoutBrowserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['logout']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceLogoutBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].logout.browser.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceRecoveryApiQueryOptions(
  options?: Parameters<(typeof client)['self-service']['recovery']['api']['get']>[0],
) {
  return {
    queryKey: getSelfServiceRecoveryApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].recovery.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['api']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceRecoveryApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceRecoveryApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].recovery.api.get({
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

export function getSelfServiceRecoveryBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/recovery/browser', keyArgs] as const
}

export function getSelfServiceRecoveryBrowserQueryOptions(
  options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0],
) {
  return {
    queryKey: getSelfServiceRecoveryBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].recovery.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['browser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceRecoveryBrowserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['recovery']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceRecoveryBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].recovery.browser.get({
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

export function getSelfServiceRecoveryFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/recovery/flows', keyArgs] as const
}

export function getSelfServiceRecoveryFlowsQueryOptions(
  options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0],
) {
  return {
    queryKey: getSelfServiceRecoveryFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].recovery.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['recovery']['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceRecoveryFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['recovery']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceRecoveryFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].recovery.flows.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceRegistrationApiQueryOptions(
  options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0],
) {
  return {
    queryKey: getSelfServiceRegistrationApiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].registration.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['api']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceRegistrationApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['registration']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceRegistrationApiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].registration.api.get({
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

export function getSelfServiceRegistrationBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/registration/browser', keyArgs] as const
}

export function getSelfServiceRegistrationBrowserQueryOptions(
  options?: Parameters<(typeof client)['self-service']['registration']['browser']['get']>[0],
) {
  return {
    queryKey: getSelfServiceRegistrationBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].registration.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['browser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceRegistrationBrowserQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSelfServiceRegistrationBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].registration.browser.get({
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

export function getSelfServiceRegistrationFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/registration/flows', keyArgs] as const
}

export function getSelfServiceRegistrationFlowsQueryOptions(
  options: Parameters<(typeof client)['self-service']['registration']['flows']['get']>[0],
) {
  return {
    queryKey: getSelfServiceRegistrationFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].registration.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['registration']['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceRegistrationFlowsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSelfServiceRegistrationFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].registration.flows.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceSettingsApiQueryOptions(
  options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0],
) {
  return {
    queryKey: getSelfServiceSettingsApiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].settings.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['api']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceSettingsApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceSettingsApiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].settings.api.get({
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

export function getSelfServiceSettingsBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/settings/browser', keyArgs] as const
}

export function getSelfServiceSettingsBrowserQueryOptions(
  options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0],
) {
  return {
    queryKey: getSelfServiceSettingsBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].settings.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['browser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceSettingsBrowserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['settings']['browser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceSettingsBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].settings.browser.get({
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

export function getSelfServiceSettingsFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/settings/flows', keyArgs] as const
}

export function getSelfServiceSettingsFlowsQueryOptions(
  options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0],
) {
  return {
    queryKey: getSelfServiceSettingsFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].settings.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['settings']['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceSettingsFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['self-service']['settings']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceSettingsFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].settings.flows.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSelfServiceVerificationApiQueryOptions(
  options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0],
) {
  return {
    queryKey: getSelfServiceVerificationApiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].verification.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['api']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceVerificationApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['self-service']['verification']['api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfServiceVerificationApiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].verification.api.get({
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

export function getSelfServiceVerificationBrowserQueryKey(
  options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/verification/browser', keyArgs] as const
}

export function getSelfServiceVerificationBrowserQueryOptions(
  options?: Parameters<(typeof client)['self-service']['verification']['browser']['get']>[0],
) {
  return {
    queryKey: getSelfServiceVerificationBrowserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].verification.browser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['browser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceVerificationBrowserQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSelfServiceVerificationBrowserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].verification.browser.get({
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

export function getSelfServiceVerificationFlowsQueryKey(
  options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self-service', '/self-service/verification/flows', keyArgs] as const
}

export function getSelfServiceVerificationFlowsQueryOptions(
  options: Parameters<(typeof client)['self-service']['verification']['flows']['get']>[0],
) {
  return {
    queryKey: getSelfServiceVerificationFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['self-service'].verification.flows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['self-service']['verification']['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfServiceVerificationFlowsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSelfServiceVerificationFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['self-service'].verification.flows.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSessionsQueryKey(options?: Parameters<typeof client.sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions', keyArgs] as const
}

export function getSessionsQueryOptions(options?: Parameters<typeof client.sessions.get>[0]) {
  return {
    queryKey: getSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sessions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sessions.delete>[0]
            options?: Parameters<typeof client.sessions.delete>[1]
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

export function getSessionsTokenExchangeQueryOptions(
  options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0],
) {
  return {
    queryKey: getSessionsTokenExchangeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sessions['token-exchange'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.sessions)['token-exchange']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSessionsTokenExchangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sessions)['token-exchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsTokenExchangeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sessions['token-exchange'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSessionsWhoamiQueryKey(
  options?: Parameters<typeof client.sessions.whoami.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/whoami', keyArgs] as const
}

export function getSessionsWhoamiQueryOptions(
  options?: Parameters<typeof client.sessions.whoami.get>[0],
) {
  return {
    queryKey: getSessionsWhoamiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sessions.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSessionsWhoami<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sessions.whoami.get>>, { error: null }>['data'],
          ReturnType<typeof getSessionsWhoamiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsWhoamiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sessions.whoami.get({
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

export function getDeleteSessionsIdMutationKey() {
  return ['sessions', '/sessions/{id}', 'DELETE'] as const
}

export function getDeleteSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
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
      const { data, error } = await client.sessions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVersionQueryOptions(options?: Parameters<typeof client.version.get>[0]) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.version.get({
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
