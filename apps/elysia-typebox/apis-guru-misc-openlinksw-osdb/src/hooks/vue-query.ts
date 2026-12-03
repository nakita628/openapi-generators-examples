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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1ActionsServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
) {
  return ['api', '/api/v1/actions/{serviceId}', toValue(params)] as const
}

export function getApiV1ActionsServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.actions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ActionsServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .actions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ActionsServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.actions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ActionsServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ActionsServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .actions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ActionsServiceIdActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
) {
  return [
    'api',
    '/api/v1/actions/{serviceId}/{actionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1ActionsServiceIdActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ActionsServiceIdActionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .actions(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ActionsServiceIdActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ActionsServiceIdActionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ActionsServiceIdActionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .actions(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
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
      const { data, error } = await client.api.v1
        .actions(toValue(params))(toValue(params2))
        .exec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ActionsServiceIdActionIdExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ActionsServiceIdActionIdExecMutationOptions<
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

export function getApiV1ActionsServiceIdActionIdHelpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
) {
  return [
    'api',
    '/api/v1/actions/{serviceId}/{actionId}/help',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1ActionsServiceIdActionIdHelpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ActionsServiceIdActionIdHelpQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .actions(toValue(params))(toValue(params2))
        .help.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ActionsServiceIdActionIdHelp<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.actions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.actions>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ActionsServiceIdActionIdHelpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.actions>>['help']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ActionsServiceIdActionIdHelpQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .actions(toValue(params))(toValue(params2))
          .help.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1LoginQueryKey() {
  return ['api', '/api/v1/login'] as const
}

export function getApiV1LoginQueryOptions(options?: Parameters<typeof client.api.v1.login.get>[0]) {
  return {
    queryKey: getApiV1LoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Login<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.login.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.login.get({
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

export function getApiV1LogoutQueryKey() {
  return ['api', '/api/v1/logout'] as const
}

export function getApiV1LogoutQueryOptions(
  options?: Parameters<typeof client.api.v1.logout.get>[0],
) {
  return {
    queryKey: getApiV1LogoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Logout<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.logout.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LogoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.logout.get({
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

export function getApiV1ServicesQueryKey() {
  return ['api', '/api/v1/services'] as const
}

export function getApiV1ServicesQueryOptions(
  options?: Parameters<typeof client.api.v1.services.get>[0],
) {
  return {
    queryKey: getApiV1ServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Services<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.services.get({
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

export function usePostApiV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.services.post>[0]
            options?: Parameters<typeof client.api.v1.services.post>[1]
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
  const mutationDefaults = getPostApiV1ServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ServicesServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.services>[0]>,
) {
  return ['api', '/api/v1/services/{serviceId}', toValue(params)] as const
}

export function getApiV1ServicesServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ServicesServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ServicesServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ServicesServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.services>[0]>) {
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
      const { data, error } = await client.api.v1.services(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ServicesServiceIdMutationOptions<TError, TOnMutateResult>(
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
