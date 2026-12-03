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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3DeploymentsQueryKey() {
  return ['v3', '/v3/deployments'] as const
}

export function getV3DeploymentsQueryOptions(
  options?: Parameters<typeof client.v3.deployments.get>[0],
) {
  return {
    queryKey: getV3DeploymentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Deployments<
  TData = Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
          ReturnType<typeof getV3DeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3DeploymentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.deployments.get({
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

export function getPostV3DeploymentsMutationKey() {
  return ['v3', '/v3/deployments', 'POST'] as const
}

export function getPostV3DeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.deployments.post>[0]
      options?: Parameters<typeof client.v3.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3DeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.deployments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.deployments.post>[0]
            options?: Parameters<typeof client.v3.deployments.post>[1]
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
  const mutationDefaults = getPostV3DeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3DeploymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.deployments>[0]>,
) {
  return ['v3', '/v3/deployments/{id}', toValue(params)] as const
}

export function getV3DeploymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3DeploymentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .deployments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3DeploymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DeploymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3DeploymentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .deployments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3DeploymentsIdMutationKey() {
  return ['v3', '/v3/deployments/{id}', 'DELETE'] as const
}

export function getDeleteV3DeploymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3DeploymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.deployments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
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
  const mutationDefaults = getDeleteV3DeploymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3HeartbeatsLogIdIdMutationKey() {
  return ['v3', '/v3/heartbeats/{logId}/{id}', 'POST'] as const
}

export function getPostV3HeartbeatsLogIdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.heartbeats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.heartbeats>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3HeartbeatsLogIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .heartbeats(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3HeartbeatsLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.heartbeats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.heartbeats>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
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
  const mutationDefaults = getPostV3HeartbeatsLogIdIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getV3LogsQueryKey() {
  return ['v3', '/v3/logs'] as const
}

export function getV3LogsQueryOptions(options?: Parameters<typeof client.v3.logs.get>[0]) {
  return {
    queryKey: getV3LogsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Logs<
  TData = Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getV3LogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3LogsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.logs.get({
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

export function getPostV3LogsMutationKey() {
  return ['v3', '/v3/logs', 'POST'] as const
}

export function getPostV3LogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.logs.post>[0]
      options?: Parameters<typeof client.v3.logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.logs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.logs.post>[0]
            options?: Parameters<typeof client.v3.logs.post>[1]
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
  const mutationDefaults = getPostV3LogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3LogsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
) {
  return ['v3', '/v3/logs/{id}', toValue(params)] as const
}

export function getV3LogsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3LogsIdDiagnoseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
) {
  return ['v3', '/v3/logs/{id}/_diagnose', toValue(params)] as const
}

export function getV3LogsIdDiagnoseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsIdDiagnoseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        ._diagnose.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsIdDiagnose<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsIdDiagnoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsIdDiagnoseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          ._diagnose.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3LogsIdDisableMutationKey() {
  return ['v3', '/v3/logs/{id}/_disable', 'POST'] as const
}

export function getPostV3LogsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(toValue(params))._disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3LogsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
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
  const mutationDefaults = getPostV3LogsIdDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3LogsIdEnableMutationKey() {
  return ['v3', '/v3/logs/{id}/_enable', 'POST'] as const
}

export function getPostV3LogsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(toValue(params))._enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3LogsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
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
  const mutationDefaults = getPostV3LogsIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3MessagesLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/messages/{logId}', toValue(params), keyArgs] as const
}

export function getV3MessagesLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3MessagesLogIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3MessagesLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3MessagesLogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3MessagesLogIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3MessagesLogIdMutationKey() {
  return ['v3', '/v3/messages/{logId}', 'POST'] as const
}

export function getPostV3MessagesLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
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
  const mutationDefaults = getPostV3MessagesLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3MessagesLogIdMutationKey() {
  return ['v3', '/v3/messages/{logId}', 'DELETE'] as const
}

export function getDeleteV3MessagesLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3MessagesLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteV3MessagesLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3MessagesLogIdBulkMutationKey() {
  return ['v3', '/v3/messages/{logId}/_bulk', 'POST'] as const
}

export function getPostV3MessagesLogIdBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(toValue(params))._bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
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
  const mutationDefaults = getPostV3MessagesLogIdBulkMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3MessagesLogIdFixMutationKey() {
  return ['v3', '/v3/messages/{logId}/_fix', 'POST'] as const
}

export function getPostV3MessagesLogIdFixMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdFixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(toValue(params))._fix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdFix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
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
  const mutationDefaults = getPostV3MessagesLogIdFixMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3MessagesLogIdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
) {
  return ['v3', '/v3/messages/{logId}/{id}', toValue(params), toValue(params2)] as const
}

export function getV3MessagesLogIdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3MessagesLogIdIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .messages(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3MessagesLogIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3MessagesLogIdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3MessagesLogIdIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .messages(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3MessagesLogIdIdMutationKey() {
  return ['v3', '/v3/messages/{logId}/{id}', 'DELETE'] as const
}

export function getDeleteV3MessagesLogIdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3MessagesLogIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .messages(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3MessagesLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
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
  const mutationDefaults = getDeleteV3MessagesLogIdIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostV3MessagesLogIdIdFixMutationKey() {
  return ['v3', '/v3/messages/{logId}/{id}/_fix', 'POST'] as const
}

export function getPostV3MessagesLogIdIdFixMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdIdFixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .messages(toValue(params))(toValue(params2))
        ._fix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdIdFix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']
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
  const mutationDefaults = getPostV3MessagesLogIdIdFixMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostV3MessagesLogIdIdHideMutationKey() {
  return ['v3', '/v3/messages/{logId}/{id}/_hide', 'POST'] as const
}

export function getPostV3MessagesLogIdIdHideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdIdHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .messages(toValue(params))(toValue(params2))
        ._hide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdIdHide<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.messages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.messages>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']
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
  const mutationDefaults = getPostV3MessagesLogIdIdHideMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostV3SourcemapsLogIdMutationKey() {
  return ['v3', '/v3/sourcemaps/{logId}', 'POST'] as const
}

export function getPostV3SourcemapsLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.sourcemaps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SourcemapsLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.sourcemaps(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3SourcemapsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.sourcemaps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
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
  const mutationDefaults = getPostV3SourcemapsLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3UptimechecksQueryKey() {
  return ['v3', '/v3/uptimechecks'] as const
}

export function getV3UptimechecksQueryOptions(
  options?: Parameters<typeof client.v3.uptimechecks.get>[0],
) {
  return {
    queryKey: getV3UptimechecksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.uptimechecks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Uptimechecks<
  TData = Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
          ReturnType<typeof getV3UptimechecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.uptimechecks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3UptimechecksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.uptimechecks.get({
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
