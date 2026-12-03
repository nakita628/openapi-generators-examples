import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getMessengerKey() {
  return ['messenger'] as const
}

export function getViberServiceMsgKey() {
  return ['viber_service_msg'] as const
}

export function getWhatsappKey() {
  return ['whatsapp'] as const
}

export function getProviderKey() {
  return ['{provider}'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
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
    queryKey: getIndexQueryKey(options),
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

export function getPostMessengerMutationKey() {
  return ['messenger', '/messenger', 'POST'] as const
}

export function getPostMessengerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messenger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messenger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messenger.post>[0]
      options?: Parameters<typeof client.messenger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessengerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messenger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessenger<
  TError = Exclude<Awaited<ReturnType<typeof client.messenger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messenger.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messenger.post>[0]
            options?: Parameters<typeof client.messenger.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessengerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessengerExternalIdQueryKey(params: Parameters<typeof client.messenger>[0]) {
  return ['messenger', '/messenger/{external_id}', params] as const
}

export function getMessengerExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messenger>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messenger>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messenger>[0],
  options?: Parameters<ReturnType<typeof client.messenger>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messenger>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessengerExternalIdQueryKey>
  >({
    queryKey: getMessengerExternalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messenger(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessengerExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messenger>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messenger>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.messenger>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messenger>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessengerExternalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messenger>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessengerExternalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMessengerExternalIdMutationKey() {
  return ['messenger', '/messenger/{external_id}', 'DELETE'] as const
}

export function getDeleteMessengerExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messenger>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messenger>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messenger>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messenger>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messenger>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessengerExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messenger(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessengerExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messenger>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messenger>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messenger>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.messenger>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messenger>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessengerExternalIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMessengerExternalIdMutationKey() {
  return ['messenger', '/messenger/{external_id}', 'PATCH'] as const
}

export function getPatchMessengerExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messenger>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messenger>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messenger>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messenger>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messenger>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessengerExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messenger(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMessengerExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messenger>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messenger>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messenger>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messenger>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messenger>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMessengerExternalIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getViberServiceMsgExternalIdQueryKey(
  params: Parameters<typeof client.viber_service_msg>[0],
) {
  return ['viber_service_msg', '/viber_service_msg/{external_id}', params] as const
}

export function getViberServiceMsgExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.viber_service_msg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.viber_service_msg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.viber_service_msg>[0],
  options?: Parameters<ReturnType<typeof client.viber_service_msg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.viber_service_msg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getViberServiceMsgExternalIdQueryKey>
  >({
    queryKey: getViberServiceMsgExternalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .viber_service_msg(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createViberServiceMsgExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.viber_service_msg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.viber_service_msg>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.viber_service_msg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.viber_service_msg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getViberServiceMsgExternalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.viber_service_msg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getViberServiceMsgExternalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWhatsappExternalIdQueryKey(params: Parameters<typeof client.whatsapp>[0]) {
  return ['whatsapp', '/whatsapp/{external_id}', params] as const
}

export function getWhatsappExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.whatsapp>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.whatsapp>[0],
  options?: Parameters<ReturnType<typeof client.whatsapp>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsapp>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappExternalIdQueryKey>
  >({
    queryKey: getWhatsappExternalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .whatsapp(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWhatsappExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.whatsapp>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.whatsapp>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWhatsappExternalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsapp>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWhatsappExternalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProviderExternalIdApplicationsMutationKey() {
  return ['{provider}', '/{provider}/{external_id}/applications', 'POST'] as const
}

export function getPostProviderExternalIdApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['applications']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProviderExternalIdApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProviderExternalIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['applications']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['applications']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['applications']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProviderExternalIdApplicationsMutationOptions<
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

export function getDeleteProviderExternalIdApplicationsApplicationIdMutationKey() {
  return [
    '{provider}',
    '/{provider}/{external_id}/applications/{application_id}',
    'DELETE',
  ] as const
}

export function getDeleteProviderExternalIdApplicationsApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['applications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProviderExternalIdApplicationsApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2)
        .applications(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProviderExternalIdApplicationsApplicationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>['applications']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>>['applications']>['delete']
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
    const mutationDefaults = getDeleteProviderExternalIdApplicationsApplicationIdMutationOptions<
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
