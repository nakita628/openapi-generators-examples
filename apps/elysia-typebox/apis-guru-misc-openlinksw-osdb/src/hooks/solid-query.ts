import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1ActionsServiceIdQueryKey(
  params: Parameters<typeof client.api.v1.actions>[0],
) {
  return ['api', '/api/v1/actions/{serviceId}', params] as const
}

export function getApiV1ActionsServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.actions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.actions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ActionsServiceIdQueryKey>
  >({
    queryKey: getApiV1ActionsServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ActionsServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.actions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ActionsServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.actions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ActionsServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ActionsServiceIdActionIdQueryKey(
  params: Parameters<typeof client.api.v1.actions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.actions>>[0],
) {
  return ['api', '/api/v1/actions/{serviceId}/{actionId}', params, params2] as const
}

export function getApiV1ActionsServiceIdActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.actions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.actions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ActionsServiceIdActionIdQueryKey>
  >({
    queryKey: getApiV1ActionsServiceIdActionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .actions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ActionsServiceIdActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.actions>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.actions>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ActionsServiceIdActionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ActionsServiceIdActionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1ActionsServiceIdActionIdExecMutationKey() {
  return ['api', '/api/v1/actions/{serviceId}/{actionId}/exec', 'POST'] as const
}

export function getPostApiV1ActionsServiceIdActionIdExecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.actions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.actions>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ActionsServiceIdActionIdExecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.actions(params)(params2).exec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ActionsServiceIdActionIdExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.actions>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.actions>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']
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
    const mutationDefaults = getPostApiV1ActionsServiceIdActionIdExecMutationOptions<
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

export function getApiV1ActionsServiceIdActionIdHelpQueryKey(
  params: Parameters<typeof client.api.v1.actions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.actions>>[0],
) {
  return ['api', '/api/v1/actions/{serviceId}/{actionId}/help', params, params2] as const
}

export function getApiV1ActionsServiceIdActionIdHelpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.actions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.actions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ActionsServiceIdActionIdHelpQueryKey>
  >({
    queryKey: getApiV1ActionsServiceIdActionIdHelpQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .actions(params)(params2)
        .help.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ActionsServiceIdActionIdHelp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.actions>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.actions>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ActionsServiceIdActionIdHelpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ActionsServiceIdActionIdHelpQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1LoginQueryKey() {
  return ['api', '/api/v1/login'] as const
}

export function getApiV1LoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LoginQueryKey>
  >({
    queryKey: getApiV1LoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Login<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LoginQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogoutQueryKey() {
  return ['api', '/api/v1/logout'] as const
}

export function getApiV1LogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogoutQueryKey>
  >({
    queryKey: getApiV1LogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Logout<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ServicesQueryKey() {
  return ['api', '/api/v1/services'] as const
}

export function getApiV1ServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServicesQueryKey>
  >({
    queryKey: getApiV1ServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Services<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ServicesMutationKey() {
  return ['api', '/api/v1/services', 'POST'] as const
}

export function getPostApiV1ServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.services.post>[0]
      options?: Parameters<typeof client.api.v1.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.services.post>[0]
            options?: Parameters<typeof client.api.v1.services.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ServicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ServicesServiceIdQueryKey(
  params: Parameters<typeof client.api.v1.services>[0],
) {
  return ['api', '/api/v1/services/{serviceId}', params] as const
}

export function getApiV1ServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServicesServiceIdQueryKey>
  >({
    queryKey: getApiV1ServicesServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ServicesServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ServicesServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiV1ServicesServiceIdMutationKey() {
  return ['api', '/api/v1/services/{serviceId}', 'DELETE'] as const
}

export function getDeleteApiV1ServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.services>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ServicesServiceIdMutationOptions<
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
