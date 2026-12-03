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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1VariablesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
) {
  return ['v1', '/v1/variables/{key}', toValue(params)] as const
}

export function getV1VariablesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.variables>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1VariablesKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .variables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1VariablesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.variables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1VariablesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.variables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1VariablesKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .variables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1VariablesKeyMutationKey() {
  return ['v1', '/v1/variables/{key}', 'PUT'] as const
}

export function getPutV1VariablesKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.variables>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.variables>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1VariablesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.variables(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1VariablesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.variables>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.variables>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['put']>[1]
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
  const mutationDefaults = getPutV1VariablesKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1VariablesKeyMutationKey() {
  return ['v1', '/v1/variables/{key}', 'DELETE'] as const
}

export function getDeleteV1VariablesKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1VariablesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.variables(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1VariablesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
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
  const mutationDefaults = getDeleteV1VariablesKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GoalsQueryKey(options?: Parameters<typeof client.v1.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/goals', keyArgs] as const
}

export function getV1GoalsQueryOptions(options?: Parameters<typeof client.v1.goals.get>[0]) {
  return {
    queryKey: getV1GoalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.goals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Goals<
  TData = Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.goals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.goals.get>>, { error: null }>['data'],
          ReturnType<typeof getV1GoalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1GoalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.goals.get({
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

export function getV1WorkflowsWorkflowKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/{workflow_key}', toValue(params), keyArgs] as const
}

export function getV1WorkflowsWorkflowKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkflowsWorkflowKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkflowsWorkflowKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkflowsWorkflowKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkflowsWorkflowKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workflows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1WorkflowsWorkflowKeyMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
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
  const mutationDefaults = getPutV1WorkflowsWorkflowKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1WorkflowsWorkflowKeyMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}', 'DELETE'] as const
}

export function getDeleteV1WorkflowsWorkflowKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WorkflowsWorkflowKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WorkflowsWorkflowKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['delete']>[1]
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
  const mutationDefaults = getDeleteV1WorkflowsWorkflowKeyMutationOptions<TError, TOnMutateResult>(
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

export function getV1CommitsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>,
) {
  return ['v1', '/v1/commits/{id}', toValue(params)] as const
}

export function getV1CommitsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.commits>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CommitsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .commits(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CommitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.commits>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CommitsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.commits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CommitsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .commits(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1SourcesKeyStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}/status', toValue(params), keyArgs] as const
}

export function getV1SourcesKeyStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourcesKeyStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .sources(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourcesKeyStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourcesKeyStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.sources>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourcesKeyStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .sources(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1PartialsPartialKeyValidateMutationKey() {
  return ['v1', '/v1/partials/{partial_key}/validate', 'PUT'] as const
}

export function getPutV1PartialsPartialKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PartialsPartialKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.partials(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PartialsPartialKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1PartialsPartialKeyValidateMutationOptions<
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

export function getV1ChannelProvidersQueryKey() {
  return ['v1', '/v1/channel_providers'] as const
}

export function getV1ChannelProvidersQueryOptions(
  options?: Parameters<typeof client.v1.channel_providers.get>[0],
) {
  return {
    queryKey: getV1ChannelProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.channel_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChannelProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.channel_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channel_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.channel_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.channel_providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChannelProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.channel_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ChannelProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.channel_providers.get({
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

export function getV1WhoamiQueryKey() {
  return ['v1', '/v1/whoami'] as const
}

export function getV1WhoamiQueryOptions(options?: Parameters<typeof client.v1.whoami.get>[0]) {
  return {
    queryKey: getV1WhoamiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Whoami<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WhoamiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WhoamiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.whoami.get({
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

export function getV1SourcesQueryKey(options?: Parameters<typeof client.v1.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources', keyArgs] as const
}

export function getV1SourcesQueryOptions(options?: Parameters<typeof client.v1.sources.get>[0]) {
  return {
    queryKey: getV1SourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Sources<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.sources.get({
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

export function getPostV1EmailLayoutsPreviewMutationKey() {
  return ['v1', '/v1/email_layouts/preview', 'POST'] as const
}

export function getPostV1EmailLayoutsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email_layouts.preview.post>[0]
      options?: Parameters<typeof client.v1.email_layouts.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailLayoutsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email_layouts.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailLayoutsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.email_layouts.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.email_layouts.preview.post>[0]
            options?: Parameters<typeof client.v1.email_layouts.preview.post>[1]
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
  const mutationDefaults = getPostV1EmailLayoutsPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1WorkflowsWorkflowKeyValidateMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}/validate', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1WorkflowsWorkflowKeyValidateMutationOptions<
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

export function getV1MessageTypesQueryKey(
  options?: Parameters<typeof client.v1.message_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/message_types', keyArgs] as const
}

export function getV1MessageTypesQueryOptions(
  options?: Parameters<typeof client.v1.message_types.get>[0],
) {
  return {
    queryKey: getV1MessageTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.message_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessageTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.message_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.message_types.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MessageTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.message_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MessageTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.message_types.get({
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

export function getV1GoalsGoalKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.goals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/goals/{goal_key}', toValue(params), keyArgs] as const
}

export function getV1GoalsGoalKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.goals>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1GoalsGoalKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .goals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1GoalsGoalKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GoalsGoalKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.goals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1GoalsGoalKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .goals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1GoalsGoalKeyMutationKey() {
  return ['v1', '/v1/goals/{goal_key}', 'PUT'] as const
}

export function getPutV1GoalsGoalKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.goals>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.goals>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GoalsGoalKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.goals(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GoalsGoalKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.goals>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['put']>[1]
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
  const mutationDefaults = getPutV1GoalsGoalKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1GoalsGoalKeyMutationKey() {
  return ['v1', '/v1/goals/{goal_key}', 'DELETE'] as const
}

export function getDeleteV1GoalsGoalKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GoalsGoalKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.goals(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GoalsGoalKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['delete']>[1]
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
  const mutationDefaults = getDeleteV1GoalsGoalKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EnvironmentsQueryKey(
  options?: Parameters<typeof client.v1.environments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/environments', keyArgs] as const
}

export function getV1EnvironmentsQueryOptions(
  options?: Parameters<typeof client.v1.environments.get>[0],
) {
  return {
    queryKey: getV1EnvironmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Environments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.environments.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EnvironmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.environments.get({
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

export function getPostV1EnvironmentsMutationKey() {
  return ['v1', '/v1/environments', 'POST'] as const
}

export function getPostV1EnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.environments.post>[0]
      options?: Parameters<typeof client.v1.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.environments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.environments.post>[0]
            options?: Parameters<typeof client.v1.environments.post>[1]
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
  const mutationDefaults = getPostV1EnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AssetsAssetIdMutationKey() {
  return ['v1', '/v1/assets/{asset_id}', 'DELETE'] as const
}

export function getDeleteV1AssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AssetsQueryKey(options?: Parameters<typeof client.v1.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assets', keyArgs] as const
}

export function getV1AssetsQueryOptions(options?: Parameters<typeof client.v1.assets.get>[0]) {
  return {
    queryKey: getV1AssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Assets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.assets.get({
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

export function getPostV1AssetsMutationKey() {
  return ['v1', '/v1/assets', 'POST'] as const
}

export function getPostV1AssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.assets.post>[0]
      options?: Parameters<typeof client.v1.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Assets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.assets.post>[0]
            options?: Parameters<typeof client.v1.assets.post>[1]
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
  const mutationDefaults = getPostV1AssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BroadcastsBroadcastKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.broadcasts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/broadcasts/{broadcast_key}', toValue(params), keyArgs] as const
}

export function getV1BroadcastsBroadcastKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.broadcasts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BroadcastsBroadcastKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .broadcasts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BroadcastsBroadcastKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BroadcastsBroadcastKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.broadcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BroadcastsBroadcastKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .broadcasts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1BroadcastsBroadcastKeyMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}', 'PUT'] as const
}

export function getPutV1BroadcastsBroadcastKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BroadcastsBroadcastKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.broadcasts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BroadcastsBroadcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['put']>[1]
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
  const mutationDefaults = getPutV1BroadcastsBroadcastKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1BroadcastsBroadcastKeyMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}', 'DELETE'] as const
}

export function getDeleteV1BroadcastsBroadcastKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BroadcastsBroadcastKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.broadcasts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BroadcastsBroadcastKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BroadcastsBroadcastKeyMutationOptions<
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

export function getPostV1FeedbackMutationKey() {
  return ['v1', '/v1/feedback', 'POST'] as const
}

export function getPostV1FeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.feedback.post>[0]
      options?: Parameters<typeof client.v1.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Feedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.feedback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.feedback.post>[0]
            options?: Parameters<typeof client.v1.feedback.post>[1]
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
  const mutationDefaults = getPostV1FeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TemplatesPreviewMutationKey() {
  return ['v1', '/v1/templates/preview', 'POST'] as const
}

export function getPostV1TemplatesPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.templates.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.templates.preview.post>[0]
      options?: Parameters<typeof client.v1.templates.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.templates.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.templates.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.templates.preview.post>[0]
            options?: Parameters<typeof client.v1.templates.preview.post>[1]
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
  const mutationDefaults = getPostV1TemplatesPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1GuidesGuideKeyActivateMutationKey() {
  return ['v1', '/v1/guides/{guide_key}/activate', 'PUT'] as const
}

export function getPutV1GuidesGuideKeyActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GuidesGuideKeyActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.guides(toValue(params)).activate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GuidesGuideKeyActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['activate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['activate']['put']>[1]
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
  const mutationDefaults = getPutV1GuidesGuideKeyActivateMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1AudiencesAudienceKeyDiscardMutationKey() {
  return ['v1', '/v1/audiences/{audience_key}/discard', 'PUT'] as const
}

export function getPutV1AudiencesAudienceKeyDiscardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AudiencesAudienceKeyDiscardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audiences(toValue(params)).discard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AudiencesAudienceKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['discard']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['discard']['put']>[1]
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
  const mutationDefaults = getPutV1AudiencesAudienceKeyDiscardMutationOptions<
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

export function getPutV1CommitsPromoteMutationKey() {
  return ['v1', '/v1/commits/promote', 'PUT'] as const
}

export function getPutV1CommitsPromoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.promote.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.commits.promote.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.commits.promote.put>[0]
      options: Parameters<typeof client.v1.commits.promote.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CommitsPromoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commits.promote.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CommitsPromote<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.promote.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.commits.promote.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.commits.promote.put>[0]
            options: Parameters<typeof client.v1.commits.promote.put>[1]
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
  const mutationDefaults = getPutV1CommitsPromoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyRunMutationKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/run', 'PUT'] as const
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WarehouseSyncsWarehouseSyncKeyRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .warehouse_syncs(toValue(params))
        .run.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WarehouseSyncsWarehouseSyncKeyRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['run']['put']>[1]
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
  const mutationDefaults = getPutV1WarehouseSyncsWarehouseSyncKeyRunMutationOptions<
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

export function getV1GuidesQueryKey(options?: Parameters<typeof client.v1.guides.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/guides', keyArgs] as const
}

export function getV1GuidesQueryOptions(options?: Parameters<typeof client.v1.guides.get>[0]) {
  return {
    queryKey: getV1GuidesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.guides.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Guides<
  TData = Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.guides.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.guides.get>>, { error: null }>['data'],
          ReturnType<typeof getV1GuidesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.guides.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1GuidesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.guides.get({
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

export function getPostV1HeadlessAccountsMutationKey() {
  return ['v1', '/v1/headless_accounts', 'POST'] as const
}

export function getPostV1HeadlessAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.headless_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.headless_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.headless_accounts.post>[0]
      options?: Parameters<typeof client.v1.headless_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HeadlessAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.headless_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HeadlessAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.headless_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.headless_accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.headless_accounts.post>[0]
            options?: Parameters<typeof client.v1.headless_accounts.post>[1]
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
  const mutationDefaults = getPostV1HeadlessAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AudiencesQueryKey(options?: Parameters<typeof client.v1.audiences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audiences', keyArgs] as const
}

export function getV1AudiencesQueryOptions(
  options?: Parameters<typeof client.v1.audiences.get>[0],
) {
  return {
    queryKey: getV1AudiencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Audiences<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.audiences.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AudiencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.audiences.get({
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

export function getPostV1HeadlessAccountsChallengeMutationKey() {
  return ['v1', '/v1/headless_accounts/challenge', 'POST'] as const
}

export function getPostV1HeadlessAccountsChallengeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.headless_accounts.challenge.post>[0]
      options?: Parameters<typeof client.v1.headless_accounts.challenge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HeadlessAccountsChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.headless_accounts.challenge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HeadlessAccountsChallenge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.headless_accounts.challenge.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.headless_accounts.challenge.post>[0]
            options?: Parameters<typeof client.v1.headless_accounts.challenge.post>[1]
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
  const mutationDefaults = getPostV1HeadlessAccountsChallengeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ReusableRequestsReusableRequestKeyDiscardMutationKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}/discard', 'PUT'] as const
}

export function getPutV1ReusableRequestsReusableRequestKeyDiscardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ReusableRequestsReusableRequestKeyDiscardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .reusable_requests(toValue(params))
        .discard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ReusableRequestsReusableRequestKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['discard']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.reusable_requests>['discard']['put']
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
  const mutationDefaults = getPutV1ReusableRequestsReusableRequestKeyDiscardMutationOptions<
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

export function getV1TranslationsQueryKey(
  options?: Parameters<typeof client.v1.translations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/translations', keyArgs] as const
}

export function getV1TranslationsQueryOptions(
  options?: Parameters<typeof client.v1.translations.get>[0],
) {
  return {
    queryKey: getV1TranslationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.translations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Translations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.translations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.translations.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TranslationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.translations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TranslationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.translations.get({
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

export function getV1TranslationsLocaleCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.translations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/translations/{locale_code}', toValue(params), keyArgs] as const
}

export function getV1TranslationsLocaleCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.translations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TranslationsLocaleCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .translations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TranslationsLocaleCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.translations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TranslationsLocaleCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.translations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TranslationsLocaleCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .translations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TranslationsLocaleCodeMutationKey() {
  return ['v1', '/v1/translations/{locale_code}', 'PUT'] as const
}

export function getPutV1TranslationsLocaleCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.translations>['put']>[0]
      options: Parameters<ReturnType<typeof client.v1.translations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TranslationsLocaleCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.translations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TranslationsLocaleCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.translations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.translations>['put']>[0]
            options: Parameters<ReturnType<typeof client.v1.translations>['put']>[1]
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
  const mutationDefaults = getPutV1TranslationsLocaleCodeMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1BroadcastsBroadcastKeyUnarchiveMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/unarchive', 'PUT'] as const
}

export function getPutV1BroadcastsBroadcastKeyUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BroadcastsBroadcastKeyUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .broadcasts(toValue(params))
        .unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BroadcastsBroadcastKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['unarchive']['put']>[1]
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
  const mutationDefaults = getPutV1BroadcastsBroadcastKeyUnarchiveMutationOptions<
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

export function getPutV1GoalsGoalKeyValidateMutationKey() {
  return ['v1', '/v1/goals/{goal_key}/validate', 'PUT'] as const
}

export function getPutV1GoalsGoalKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GoalsGoalKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.goals(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GoalsGoalKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1GoalsGoalKeyValidateMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1TagsNameMutationKey() {
  return ['v1', '/v1/tags/{name}', 'PUT'] as const
}

export function getPutV1TagsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TagsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TagsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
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
  const mutationDefaults = getPutV1TagsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TagsNameMutationKey() {
  return ['v1', '/v1/tags/{name}', 'DELETE'] as const
}

export function getDeleteV1TagsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TagsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TagsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TagsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SourcesKeyRehearseMutationKey() {
  return ['v1', '/v1/sources/{key}/rehearse', 'POST'] as const
}

export function getPostV1SourcesKeyRehearseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourcesKeyRehearseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources(toValue(params)).rehearse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SourcesKeyRehearse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['rehearse']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['rehearse']['post']>[1]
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
  const mutationDefaults = getPostV1SourcesKeyRehearseMutationOptions<TError, TOnMutateResult>(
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

export function getV1SchemasQueryKey(options?: Parameters<typeof client.v1.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/schemas', keyArgs] as const
}

export function getV1SchemasQueryOptions(options?: Parameters<typeof client.v1.schemas.get>[0]) {
  return {
    queryKey: getV1SchemasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.schemas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Schemas<
  TData = Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.schemas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.schemas.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SchemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SchemasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.schemas.get({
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

export function getV1ChannelGroupsQueryKey(
  options?: Parameters<typeof client.v1.channel_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/channel_groups', keyArgs] as const
}

export function getV1ChannelGroupsQueryOptions(
  options?: Parameters<typeof client.v1.channel_groups.get>[0],
) {
  return {
    queryKey: getV1ChannelGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.channel_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChannelGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.channel_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channel_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.channel_groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.channel_groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChannelGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.channel_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ChannelGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.channel_groups.get({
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

export function getV1PartialsPartialKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.partials>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/partials/{partial_key}', toValue(params), keyArgs] as const
}

export function getV1PartialsPartialKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.partials>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PartialsPartialKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .partials(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PartialsPartialKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PartialsPartialKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.partials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PartialsPartialKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .partials(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1PartialsPartialKeyMutationKey() {
  return ['v1', '/v1/partials/{partial_key}', 'PUT'] as const
}

export function getPutV1PartialsPartialKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.partials>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partials>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PartialsPartialKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.partials(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PartialsPartialKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.partials>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['put']>[1]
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
  const mutationDefaults = getPutV1PartialsPartialKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1PartialsPartialKeyMutationKey() {
  return ['v1', '/v1/partials/{partial_key}', 'DELETE'] as const
}

export function getDeleteV1PartialsPartialKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PartialsPartialKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.partials(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PartialsPartialKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['delete']>[1]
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
  const mutationDefaults = getDeleteV1PartialsPartialKeyMutationOptions<TError, TOnMutateResult>(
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

export function getV1VariablesQueryKey(options?: Parameters<typeof client.v1.variables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/variables', keyArgs] as const
}

export function getV1VariablesQueryOptions(
  options?: Parameters<typeof client.v1.variables.get>[0],
) {
  return {
    queryKey: getV1VariablesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.variables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Variables<
  TData = Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VariablesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.variables.get({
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

export function getV1GuidesGuideKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.guides>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/guides/{guide_key}', toValue(params), keyArgs] as const
}

export function getV1GuidesGuideKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.guides>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1GuidesGuideKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .guides(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1GuidesGuideKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GuidesGuideKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.guides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1GuidesGuideKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .guides(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1GuidesGuideKeyMutationKey() {
  return ['v1', '/v1/guides/{guide_key}', 'PUT'] as const
}

export function getPutV1GuidesGuideKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.guides>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.guides>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GuidesGuideKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.guides(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GuidesGuideKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.guides>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['put']>[1]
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
  const mutationDefaults = getPutV1GuidesGuideKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1GuidesGuideKeyMutationKey() {
  return ['v1', '/v1/guides/{guide_key}', 'DELETE'] as const
}

export function getDeleteV1GuidesGuideKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GuidesGuideKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.guides(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GuidesGuideKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['delete']>[1]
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
  const mutationDefaults = getDeleteV1GuidesGuideKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SourcesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}', toValue(params), keyArgs] as const
}

export function getV1SourcesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourcesKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourcesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourcesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourcesKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1SourcesKeyMutationKey() {
  return ['v1', '/v1/sources/{key}', 'PUT'] as const
}

export function getPutV1SourcesKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.sources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.sources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SourcesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SourcesKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.sources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['put']>[1]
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
  const mutationDefaults = getPutV1SourcesKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SourcesKeyMutationKey() {
  return ['v1', '/v1/sources/{key}', 'DELETE'] as const
}

export function getDeleteV1SourcesKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SourcesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.sources(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SourcesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SourcesKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1ReusableRequestsReusableRequestKeyValidateMutationKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}/validate', 'PUT'] as const
}

export function getPutV1ReusableRequestsReusableRequestKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ReusableRequestsReusableRequestKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .reusable_requests(toValue(params))
        .validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ReusableRequestsReusableRequestKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.reusable_requests>['validate']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.reusable_requests>['validate']['put']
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
  const mutationDefaults = getPutV1ReusableRequestsReusableRequestKeyValidateMutationOptions<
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

export function getPutV1CommitsIdPromoteMutationKey() {
  return ['v1', '/v1/commits/{id}/promote', 'PUT'] as const
}

export function getPutV1CommitsIdPromoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CommitsIdPromoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commits(toValue(params)).promote.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CommitsIdPromote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.commits>['promote']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.commits>['promote']['put']>[1]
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
  const mutationDefaults = getPutV1CommitsIdPromoteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1HeadlessAccountsStatusQueryKey() {
  return ['v1', '/v1/headless_accounts/status'] as const
}

export function getV1HeadlessAccountsStatusQueryOptions(
  options?: Parameters<typeof client.v1.headless_accounts.status.get>[0],
) {
  return {
    queryKey: getV1HeadlessAccountsStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.headless_accounts.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1HeadlessAccountsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.headless_accounts.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1HeadlessAccountsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.headless_accounts.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1HeadlessAccountsStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.headless_accounts.status.get({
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

export function getPutV1MessageTypesMessageTypeKeyValidateMutationKey() {
  return ['v1', '/v1/message_types/{message_type_key}/validate', 'PUT'] as const
}

export function getPutV1MessageTypesMessageTypeKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MessageTypesMessageTypeKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .message_types(toValue(params))
        .validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MessageTypesMessageTypeKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.message_types>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1MessageTypesMessageTypeKeyValidateMutationOptions<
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

export function getPutV1WorkflowsWorkflowKeyUnarchiveMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}/unarchive', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowKeyUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowKeyUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workflows(toValue(params))
        .unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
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
  const mutationDefaults = getPutV1WorkflowsWorkflowKeyUnarchiveMutationOptions<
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

export function getV1ChannelsQueryKey(options?: Parameters<typeof client.v1.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/channels', keyArgs] as const
}

export function getV1ChannelsQueryOptions(options?: Parameters<typeof client.v1.channels.get>[0]) {
  return {
    queryKey: getV1ChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Channels<
  TData = Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.channels.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.channels.get({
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

export function getV1EnvironmentsEnvironmentSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
) {
  return ['v1', '/v1/environments/{environment_slug}', toValue(params)] as const
}

export function getV1EnvironmentsEnvironmentSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EnvironmentsEnvironmentSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .environments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EnvironmentsEnvironmentSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EnvironmentsEnvironmentSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EnvironmentsEnvironmentSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .environments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1EnvironmentsEnvironmentSlugMutationKey() {
  return ['v1', '/v1/environments/{environment_slug}', 'PUT'] as const
}

export function getPutV1EnvironmentsEnvironmentSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EnvironmentsEnvironmentSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EnvironmentsEnvironmentSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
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
  const mutationDefaults = getPutV1EnvironmentsEnvironmentSlugMutationOptions<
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

export function getDeleteV1EnvironmentsEnvironmentSlugMutationKey() {
  return ['v1', '/v1/environments/{environment_slug}', 'DELETE'] as const
}

export function getDeleteV1EnvironmentsEnvironmentSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EnvironmentsEnvironmentSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EnvironmentsEnvironmentSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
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
  const mutationDefaults = getDeleteV1EnvironmentsEnvironmentSlugMutationOptions<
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

export function getV1PartialsQueryKey(options?: Parameters<typeof client.v1.partials.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/partials', keyArgs] as const
}

export function getV1PartialsQueryOptions(options?: Parameters<typeof client.v1.partials.get>[0]) {
  return {
    queryKey: getV1PartialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.partials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Partials<
  TData = Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.partials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.partials.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PartialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.partials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PartialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.partials.get({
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

export function getV1ChannelProvidersProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_providers>[0]>,
) {
  return ['v1', '/v1/channel_providers/{provider_id}', toValue(params)] as const
}

export function getV1ChannelProvidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.channel_providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ChannelProvidersProviderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .channel_providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChannelProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channel_providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChannelProvidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.channel_providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChannelProvidersProviderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .channel_providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1WarehouseSyncsWarehouseSyncKeySettingsMutationKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/settings', 'PUT'] as const
}

export function getPutV1WarehouseSyncsWarehouseSyncKeySettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WarehouseSyncsWarehouseSyncKeySettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .warehouse_syncs(toValue(params))
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WarehouseSyncsWarehouseSyncKeySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['settings']['put']>[1]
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
  const mutationDefaults = getPutV1WarehouseSyncsWarehouseSyncKeySettingsMutationOptions<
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

export function getV1MessageTypesMessageTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.message_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/message_types/{message_type_key}', toValue(params), keyArgs] as const
}

export function getV1MessageTypesMessageTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.message_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MessageTypesMessageTypeKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .message_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MessageTypesMessageTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MessageTypesMessageTypeKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.message_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MessageTypesMessageTypeKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .message_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1MessageTypesMessageTypeKeyMutationKey() {
  return ['v1', '/v1/message_types/{message_type_key}', 'PUT'] as const
}

export function getPutV1MessageTypesMessageTypeKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.message_types>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.message_types>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MessageTypesMessageTypeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.message_types(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MessageTypesMessageTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.message_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.message_types>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.message_types>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.message_types>['put']>[1]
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
  const mutationDefaults = getPutV1MessageTypesMessageTypeKeyMutationOptions<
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

export function getV1MembersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.members>[0]>,
) {
  return ['v1', '/v1/members/{id}', toValue(params)] as const
}

export function getV1MembersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.members>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.members>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MembersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .members(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.members>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MembersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MembersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .members(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1MembersIdMutationKey() {
  return ['v1', '/v1/members/{id}', 'DELETE'] as const
}

export function getDeleteV1MembersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.members>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.members>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.members>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MembersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.members(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MembersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.members>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.members>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.members>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.members>['delete']>[1]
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
  const mutationDefaults = getDeleteV1MembersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AudiencesAudienceKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.audiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audiences/{audience_key}', toValue(params), keyArgs] as const
}

export function getV1AudiencesAudienceKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.audiences>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AudiencesAudienceKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .audiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AudiencesAudienceKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AudiencesAudienceKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AudiencesAudienceKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .audiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AudiencesAudienceKeyMutationKey() {
  return ['v1', '/v1/audiences/{audience_key}', 'PUT'] as const
}

export function getPutV1AudiencesAudienceKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audiences>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audiences>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AudiencesAudienceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audiences(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AudiencesAudienceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.audiences>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['put']>[1]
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
  const mutationDefaults = getPutV1AudiencesAudienceKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1AudiencesAudienceKeyMutationKey() {
  return ['v1', '/v1/audiences/{audience_key}', 'DELETE'] as const
}

export function getDeleteV1AudiencesAudienceKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AudiencesAudienceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audiences(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AudiencesAudienceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AudiencesAudienceKeyMutationOptions<TError, TOnMutateResult>(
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

export function getV1WebhooksQueryKey(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function getV1WebhooksQueryOptions(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  return {
    queryKey: getV1WebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.webhooks.get({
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

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.webhooks.post>[0]
            options?: Parameters<typeof client.v1.webhooks.post>[1]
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
  const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1PartialsPartialKeyDiscardMutationKey() {
  return ['v1', '/v1/partials/{partial_key}/discard', 'PUT'] as const
}

export function getPutV1PartialsPartialKeyDiscardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PartialsPartialKeyDiscardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.partials(toValue(params)).discard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PartialsPartialKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['discard']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['discard']['put']>[1]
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
  const mutationDefaults = getPutV1PartialsPartialKeyDiscardMutationOptions<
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

export function getV1PreferenceCenterQueryKey(
  options?: Parameters<typeof client.v1.preference_center.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preference_center', keyArgs] as const
}

export function getV1PreferenceCenterQueryOptions(
  options?: Parameters<typeof client.v1.preference_center.get>[0],
) {
  return {
    queryKey: getV1PreferenceCenterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.preference_center.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PreferenceCenter<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.preference_center.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_center.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.preference_center.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.preference_center.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PreferenceCenterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.preference_center.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PreferenceCenterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.preference_center.get({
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

export function getPutV1PreferenceCenterMutationKey() {
  return ['v1', '/v1/preference_center', 'PUT'] as const
}

export function getPutV1PreferenceCenterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_center.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.preference_center.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.preference_center.put>[0]
      options?: Parameters<typeof client.v1.preference_center.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PreferenceCenterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.preference_center.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PreferenceCenter<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_center.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.preference_center.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.preference_center.put>[0]
            options?: Parameters<typeof client.v1.preference_center.put>[1]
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
  const mutationDefaults = getPutV1PreferenceCenterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1CommitsIdRevertMutationKey() {
  return ['v1', '/v1/commits/{id}/revert', 'PUT'] as const
}

export function getPutV1CommitsIdRevertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CommitsIdRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commits(toValue(params)).revert.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CommitsIdRevert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.commits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.commits>['revert']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.commits>['revert']['put']>[1]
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
  const mutationDefaults = getPutV1CommitsIdRevertMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CommitsQueryKey(options?: Parameters<typeof client.v1.commits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/commits', keyArgs] as const
}

export function getV1CommitsQueryOptions(options?: Parameters<typeof client.v1.commits.get>[0]) {
  return {
    queryKey: getV1CommitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.commits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Commits<
  TData = Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.commits.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CommitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.commits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CommitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.commits.get({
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

export function getPutV1CommitsMutationKey() {
  return ['v1', '/v1/commits', 'PUT'] as const
}

export function getPutV1CommitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.commits.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.commits.put>[0]
      options?: Parameters<typeof client.v1.commits.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.commits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Commits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commits.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.commits.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.commits.put>[0]
            options?: Parameters<typeof client.v1.commits.put>[1]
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
  const mutationDefaults = getPutV1CommitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HeadlessAccountsClaimMutationKey() {
  return ['v1', '/v1/headless_accounts/claim', 'POST'] as const
}

export function getPostV1HeadlessAccountsClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.headless_accounts.claim.post>[0]
      options?: Parameters<typeof client.v1.headless_accounts.claim.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HeadlessAccountsClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.headless_accounts.claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HeadlessAccountsClaim<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.headless_accounts.claim.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.headless_accounts.claim.post>[0]
            options?: Parameters<typeof client.v1.headless_accounts.claim.post>[1]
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
  const mutationDefaults = getPostV1HeadlessAccountsClaimMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WarehousesWarehouseKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouses/{warehouse_key}', toValue(params), keyArgs] as const
}

export function getV1WarehousesWarehouseKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WarehousesWarehouseKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .warehouses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WarehousesWarehouseKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WarehousesWarehouseKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WarehousesWarehouseKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .warehouses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BillingSummaryQueryKey() {
  return ['v1', '/v1/billing/summary'] as const
}

export function getV1BillingSummaryQueryOptions(
  options?: Parameters<typeof client.v1.billing.summary.get>[0],
) {
  return {
    queryKey: getV1BillingSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.billing.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BillingSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.billing.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.billing.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BillingSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.billing.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BillingSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.billing.summary.get({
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

export function getV1WarehouseSyncsQueryKey(
  options?: Parameters<typeof client.v1.warehouse_syncs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouse_syncs', keyArgs] as const
}

export function getV1WarehouseSyncsQueryOptions(
  options?: Parameters<typeof client.v1.warehouse_syncs.get>[0],
) {
  return {
    queryKey: getV1WarehouseSyncsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.warehouse_syncs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1WarehouseSyncs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.warehouse_syncs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WarehouseSyncsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.warehouse_syncs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WarehouseSyncsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.warehouse_syncs.get({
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

export function getV1SchemasItemTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.schemas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/schemas/{item_type}', toValue(params), keyArgs] as const
}

export function getV1SchemasItemTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.schemas>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SchemasItemTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .schemas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SchemasItemType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SchemasItemTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.schemas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SchemasItemTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .schemas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1SchemasItemTypeMutationKey() {
  return ['v1', '/v1/schemas/{item_type}', 'PUT'] as const
}

export function getPutV1SchemasItemTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.schemas>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.schemas>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SchemasItemTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.schemas(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SchemasItemType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.schemas>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.schemas>['put']>[1]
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
  const mutationDefaults = getPutV1SchemasItemTypeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1BroadcastsBroadcastKeyCancelMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/cancel', 'PUT'] as const
}

export function getPutV1BroadcastsBroadcastKeyCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BroadcastsBroadcastKeyCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.broadcasts(toValue(params)).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BroadcastsBroadcastKeyCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['cancel']['put']>[1]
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
  const mutationDefaults = getPutV1BroadcastsBroadcastKeyCancelMutationOptions<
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

export function getV1ReusableRequestsQueryKey(
  options?: Parameters<typeof client.v1.reusable_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reusable_requests', keyArgs] as const
}

export function getV1ReusableRequestsQueryOptions(
  options?: Parameters<typeof client.v1.reusable_requests.get>[0],
) {
  return {
    queryKey: getV1ReusableRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reusable_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReusableRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reusable_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reusable_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reusable_requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reusable_requests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReusableRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reusable_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReusableRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reusable_requests.get({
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

export function getV1EnvironmentsEnvironmentSlugDefaultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
) {
  return ['v1', '/v1/environments/{environment_slug}/defaults', toValue(params)] as const
}

export function getV1EnvironmentsEnvironmentSlugDefaultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EnvironmentsEnvironmentSlugDefaultsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .environments(toValue(params))
        .defaults.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EnvironmentsEnvironmentSlugDefaults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EnvironmentsEnvironmentSlugDefaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EnvironmentsEnvironmentSlugDefaultsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .environments(toValue(params))
          .defaults.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1EnvironmentsEnvironmentSlugDefaultsMutationKey() {
  return ['v1', '/v1/environments/{environment_slug}/defaults', 'PUT'] as const
}

export function getPutV1EnvironmentsEnvironmentSlugDefaultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EnvironmentsEnvironmentSlugDefaultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .environments(toValue(params))
        .defaults.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EnvironmentsEnvironmentSlugDefaults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.environments>['defaults']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environments>['defaults']['put']>[1]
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
  const mutationDefaults = getPutV1EnvironmentsEnvironmentSlugDefaultsMutationOptions<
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

export function getV1BranchesQueryKey(options?: Parameters<typeof client.v1.branches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/branches', keyArgs] as const
}

export function getV1BranchesQueryOptions(options?: Parameters<typeof client.v1.branches.get>[0]) {
  return {
    queryKey: getV1BranchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.branches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Branches<
  TData = Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.branches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.branches.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.branches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BranchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.branches.get({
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

export function getPutV1PartialsPartialKeyUnarchiveMutationKey() {
  return ['v1', '/v1/partials/{partial_key}/unarchive', 'PUT'] as const
}

export function getPutV1PartialsPartialKeyUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PartialsPartialKeyUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.partials(toValue(params)).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PartialsPartialKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.partials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.partials>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.partials>['unarchive']['put']>[1]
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
  const mutationDefaults = getPutV1PartialsPartialKeyUnarchiveMutationOptions<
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

export function getV1ReusableRequestsReusableRequestKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reusable_requests/{reusable_request_key}', toValue(params), keyArgs] as const
}

export function getV1ReusableRequestsReusableRequestKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReusableRequestsReusableRequestKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .reusable_requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReusableRequestsReusableRequestKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReusableRequestsReusableRequestKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ReusableRequestsReusableRequestKeyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .reusable_requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ReusableRequestsReusableRequestKeyMutationKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}', 'PUT'] as const
}

export function getPutV1ReusableRequestsReusableRequestKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ReusableRequestsReusableRequestKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.reusable_requests(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ReusableRequestsReusableRequestKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['put']>[1]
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
  const mutationDefaults = getPutV1ReusableRequestsReusableRequestKeyMutationOptions<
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

export function getDeleteV1ReusableRequestsReusableRequestKeyMutationKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}', 'DELETE'] as const
}

export function getDeleteV1ReusableRequestsReusableRequestKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ReusableRequestsReusableRequestKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .reusable_requests(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ReusableRequestsReusableRequestKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ReusableRequestsReusableRequestKeyMutationOptions<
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

export function getV1PreferenceCategoriesQueryKey() {
  return ['v1', '/v1/preference_categories'] as const
}

export function getV1PreferenceCategoriesQueryOptions(
  options?: Parameters<typeof client.v1.preference_categories.get>[0],
) {
  return {
    queryKey: getV1PreferenceCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.preference_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PreferenceCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preference_categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.preference_categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PreferenceCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.preference_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PreferenceCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.preference_categories.get({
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

export function getV1AuditLogsQueryKey(options?: Parameters<typeof client.v1.audit_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audit_logs', keyArgs] as const
}

export function getV1AuditLogsQueryOptions(
  options?: Parameters<typeof client.v1.audit_logs.get>[0],
) {
  return {
    queryKey: getV1AuditLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.audit_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AuditLogs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audit_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.audit_logs.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AuditLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.audit_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AuditLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.audit_logs.get({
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

export function getV1EmailLayoutsEmailLayoutKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.email_layouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email_layouts/{email_layout_key}', toValue(params), keyArgs] as const
}

export function getV1EmailLayoutsEmailLayoutKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.email_layouts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EmailLayoutsEmailLayoutKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .email_layouts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailLayoutsEmailLayoutKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailLayoutsEmailLayoutKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.email_layouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EmailLayoutsEmailLayoutKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .email_layouts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1EmailLayoutsEmailLayoutKeyMutationKey() {
  return ['v1', '/v1/email_layouts/{email_layout_key}', 'PUT'] as const
}

export function getPutV1EmailLayoutsEmailLayoutKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailLayoutsEmailLayoutKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email_layouts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailLayoutsEmailLayoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email_layouts>['put']>[1]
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
  const mutationDefaults = getPutV1EmailLayoutsEmailLayoutKeyMutationOptions<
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

export function getPutV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationKey() {
  return ['v1', '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}', 'PUT'] as const
}

export function getPutV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.goals>['attachments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .goals(toValue(params))
        .attachments(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GoalsGoalKeyAttachmentsResourceTypeResourceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.goals>['attachments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['put']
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
  const mutationDefaults = getPutV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationKey() {
  return [
    'v1',
    '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}',
    'DELETE',
  ] as const
}

export function getDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.goals>['attachments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .goals(toValue(params))
        .attachments(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.goals>['attachments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1.goals>['attachments']>>['delete']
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
  const mutationDefaults = getDeleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1BroadcastsBroadcastKeyRunMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/run', 'PUT'] as const
}

export function getPutV1BroadcastsBroadcastKeyRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BroadcastsBroadcastKeyRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.broadcasts(toValue(params)).run.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BroadcastsBroadcastKeyRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['run']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['run']['put']>[1]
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
  const mutationDefaults = getPutV1BroadcastsBroadcastKeyRunMutationOptions<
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

export function getPostV1PartialsPreviewMutationKey() {
  return ['v1', '/v1/partials/preview', 'POST'] as const
}

export function getPostV1PartialsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.partials.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.partials.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.partials.preview.post>[0]
      options?: Parameters<typeof client.v1.partials.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PartialsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.partials.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PartialsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.partials.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.partials.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.partials.preview.post>[0]
            options?: Parameters<typeof client.v1.partials.preview.post>[1]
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
  const mutationDefaults = getPostV1PartialsPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AssetsUploadsMutationKey() {
  return ['v1', '/v1/assets/uploads', 'POST'] as const
}

export function getPostV1AssetsUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.assets.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.assets.uploads.post>[0]
      options?: Parameters<typeof client.v1.assets.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssetsUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assets.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssetsUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.assets.uploads.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.assets.uploads.post>[0]
            options?: Parameters<typeof client.v1.assets.uploads.post>[1]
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
  const mutationDefaults = getPostV1AssetsUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WarehousesQueryKey(options?: Parameters<typeof client.v1.warehouses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouses', keyArgs] as const
}

export function getV1WarehousesQueryOptions(
  options?: Parameters<typeof client.v1.warehouses.get>[0],
) {
  return {
    queryKey: getV1WarehousesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.warehouses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Warehouses<
  TData = Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WarehousesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.warehouses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WarehousesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.warehouses.get({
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

export function getPutV1EmailLayoutsEmailLayoutKeyValidateMutationKey() {
  return ['v1', '/v1/email_layouts/{email_layout_key}/validate', 'PUT'] as const
}

export function getPutV1EmailLayoutsEmailLayoutKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailLayoutsEmailLayoutKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .email_layouts(toValue(params))
        .validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailLayoutsEmailLayoutKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email_layouts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email_layouts>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email_layouts>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1EmailLayoutsEmailLayoutKeyValidateMutationOptions<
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

export function getPutV1ReusableRequestsReusableRequestKeyUnarchiveMutationKey() {
  return ['v1', '/v1/reusable_requests/{reusable_request_key}/unarchive', 'PUT'] as const
}

export function getPutV1ReusableRequestsReusableRequestKeyUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ReusableRequestsReusableRequestKeyUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .reusable_requests(toValue(params))
        .unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ReusableRequestsReusableRequestKeyUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reusable_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.reusable_requests>['unarchive']['put']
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
  const mutationDefaults = getPutV1ReusableRequestsReusableRequestKeyUnarchiveMutationOptions<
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

export function getV1MembersQueryKey(options?: Parameters<typeof client.v1.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/members', keyArgs] as const
}

export function getV1MembersQueryOptions(options?: Parameters<typeof client.v1.members.get>[0]) {
  return {
    queryKey: getV1MembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Members<
  TData = Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.members.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.members.get({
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

export function getPostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}/steps/{step_ref}/preview_template', 'POST'] as const
}

export function getPostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workflows>['steps']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workflows(toValue(params))
        .steps(toValue(params2))
        .preview_template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workflows>['steps']>['preview_template']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workflows>['steps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.workflows>['steps']
                >['preview_template']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.workflows>['steps']
              >['preview_template']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.workflows>['steps']
              >['preview_template']['post']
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
  const mutationDefaults = getPostV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateMutationOptions<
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

export function getPutV1TranslationsLocaleCodeValidateMutationKey() {
  return ['v1', '/v1/translations/{locale_code}/validate', 'PUT'] as const
}

export function getPutV1TranslationsLocaleCodeValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TranslationsLocaleCodeValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .translations(toValue(params))
        .validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TranslationsLocaleCodeValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.translations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.translations>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.translations>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1TranslationsLocaleCodeValidateMutationOptions<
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

export function getV1WarehouseSyncsWarehouseSyncKeyRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/runs', toValue(params), keyArgs] as const
}

export function getV1WarehouseSyncsWarehouseSyncKeyRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WarehouseSyncsWarehouseSyncKeyRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .warehouse_syncs(toValue(params))
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WarehouseSyncsWarehouseSyncKeyRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WarehouseSyncsWarehouseSyncKeyRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1WarehouseSyncsWarehouseSyncKeyRunsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .warehouse_syncs(toValue(params))
          .runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1PreferenceCategoriesNameMutationKey() {
  return ['v1', '/v1/preference_categories/{name}', 'PUT'] as const
}

export function getPutV1PreferenceCategoriesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.preference_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PreferenceCategoriesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .preference_categories(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PreferenceCategoriesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preference_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.preference_categories>['put']>[1]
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
  const mutationDefaults = getPutV1PreferenceCategoriesNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1PreferenceCategoriesNameMutationKey() {
  return ['v1', '/v1/preference_categories/{name}', 'DELETE'] as const
}

export function getDeleteV1PreferenceCategoriesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.preference_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PreferenceCategoriesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .preference_categories(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PreferenceCategoriesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preference_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preference_categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.preference_categories>['delete']>[1]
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
  const mutationDefaults = getDeleteV1PreferenceCategoriesNameMutationOptions<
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

export function getPutV1BranchesBranchSlugRebaseMutationKey() {
  return ['v1', '/v1/branches/{branch_slug}/rebase', 'PUT'] as const
}

export function getPutV1BranchesBranchSlugRebaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BranchesBranchSlugRebaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.branches(toValue(params)).rebase.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BranchesBranchSlugRebase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.branches>['rebase']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.branches>['rebase']['put']>[1]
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
  const mutationDefaults = getPutV1BranchesBranchSlugRebaseMutationOptions<TError, TOnMutateResult>(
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

export function getV1BroadcastsQueryKey(options?: Parameters<typeof client.v1.broadcasts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/broadcasts', keyArgs] as const
}

export function getV1BroadcastsQueryOptions(
  options?: Parameters<typeof client.v1.broadcasts.get>[0],
) {
  return {
    queryKey: getV1BroadcastsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Broadcasts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.broadcasts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.broadcasts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BroadcastsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.broadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BroadcastsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.broadcasts.get({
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

export function getV1WorkflowsQueryKey(options?: Parameters<typeof client.v1.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows', keyArgs] as const
}

export function getV1WorkflowsQueryOptions(
  options?: Parameters<typeof client.v1.workflows.get>[0],
) {
  return {
    queryKey: getV1WorkflowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Workflows<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WorkflowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.workflows.get({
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

export function getPutV1WorkflowsWorkflowKeyDiscardMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}/discard', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowKeyDiscardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowKeyDiscardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).discard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['discard']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['discard']['put']>[1]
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
  const mutationDefaults = getPutV1WorkflowsWorkflowKeyDiscardMutationOptions<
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

export function getPutV1GuidesGuideKeyValidateMutationKey() {
  return ['v1', '/v1/guides/{guide_key}/validate', 'PUT'] as const
}

export function getPutV1GuidesGuideKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GuidesGuideKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.guides(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GuidesGuideKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1GuidesGuideKeyValidateMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1WorkflowsWorkflowKeyRunMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}/run', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowKeyRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowKeyRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).run.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowKeyRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['run']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['run']['put']>[1]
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
  const mutationDefaults = getPutV1WorkflowsWorkflowKeyRunMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1BroadcastsBroadcastKeySendMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/send', 'PUT'] as const
}

export function getPutV1BroadcastsBroadcastKeySendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BroadcastsBroadcastKeySendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.broadcasts(toValue(params)).send.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BroadcastsBroadcastKeySend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['send']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['send']['put']>[1]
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
  const mutationDefaults = getPutV1BroadcastsBroadcastKeySendMutationOptions<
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

export function getPutV1GuidesGuideKeyDiscardMutationKey() {
  return ['v1', '/v1/guides/{guide_key}/discard', 'PUT'] as const
}

export function getPutV1GuidesGuideKeyDiscardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GuidesGuideKeyDiscardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.guides(toValue(params)).discard.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GuidesGuideKeyDiscard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['discard']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['discard']['put']>[1]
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
  const mutationDefaults = getPutV1GuidesGuideKeyDiscardMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1BroadcastsBroadcastKeyValidateMutationKey() {
  return ['v1', '/v1/broadcasts/{broadcast_key}/validate', 'PUT'] as const
}

export function getPutV1BroadcastsBroadcastKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BroadcastsBroadcastKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .broadcasts(toValue(params))
        .validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BroadcastsBroadcastKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.broadcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.broadcasts>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.broadcasts>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1BroadcastsBroadcastKeyValidateMutationOptions<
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

export function getPutV1GuidesGuideKeyUnarchiveMutationKey() {
  return ['v1', '/v1/guides/{guide_key}/unarchive', 'PUT'] as const
}

export function getPutV1GuidesGuideKeyUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GuidesGuideKeyUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.guides(toValue(params)).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GuidesGuideKeyUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.guides>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.guides>['unarchive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.guides>['unarchive']['put']>[1]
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
  const mutationDefaults = getPutV1GuidesGuideKeyUnarchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1SchemasItemTypeValidateMutationKey() {
  return ['v1', '/v1/schemas/{item_type}/validate', 'PUT'] as const
}

export function getPutV1SchemasItemTypeValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SchemasItemTypeValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.schemas(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SchemasItemTypeValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.schemas>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.schemas>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.schemas>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1SchemasItemTypeValidateMutationOptions<TError, TOnMutateResult>(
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

export function getV1ChannelGroupsChannelGroupKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>,
) {
  return ['v1', '/v1/channel_groups/{channel_group_key}', toValue(params)] as const
}

export function getV1ChannelGroupsChannelGroupKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.channel_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ChannelGroupsChannelGroupKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .channel_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChannelGroupsChannelGroupKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChannelGroupsChannelGroupKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.channel_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChannelGroupsChannelGroupKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .channel_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ChannelGroupsChannelGroupKeyMutationKey() {
  return ['v1', '/v1/channel_groups/{channel_group_key}', 'PUT'] as const
}

export function getPutV1ChannelGroupsChannelGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ChannelGroupsChannelGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.channel_groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ChannelGroupsChannelGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.channel_groups>['put']>[1]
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
  const mutationDefaults = getPutV1ChannelGroupsChannelGroupKeyMutationOptions<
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

export function getDeleteV1ChannelGroupsChannelGroupKeyMutationKey() {
  return ['v1', '/v1/channel_groups/{channel_group_key}', 'DELETE'] as const
}

export function getDeleteV1ChannelGroupsChannelGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ChannelGroupsChannelGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.channel_groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ChannelGroupsChannelGroupKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channel_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channel_groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.channel_groups>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ChannelGroupsChannelGroupKeyMutationOptions<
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

export function getV1SourcesKeyEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}/events', toValue(params), keyArgs] as const
}

export function getV1SourcesKeyEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourcesKeyEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .sources(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourcesKeyEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourcesKeyEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.sources>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourcesKeyEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .sources(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyValidateMutationKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}/validate', 'PUT'] as const
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WarehouseSyncsWarehouseSyncKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .warehouse_syncs(toValue(params))
        .validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WarehouseSyncsWarehouseSyncKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1WarehouseSyncsWarehouseSyncKeyValidateMutationOptions<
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

export function getV1SourceProvidersQueryKey() {
  return ['v1', '/v1/source_providers'] as const
}

export function getV1SourceProvidersQueryOptions(
  options?: Parameters<typeof client.v1.source_providers.get>[0],
) {
  return {
    queryKey: getV1SourceProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.source_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourceProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.source_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.source_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.source_providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourceProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.source_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SourceProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.source_providers.get({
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

export function getPutV1AudiencesAudienceKeyValidateMutationKey() {
  return ['v1', '/v1/audiences/{audience_key}/validate', 'PUT'] as const
}

export function getPutV1AudiencesAudienceKeyValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AudiencesAudienceKeyValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audiences(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AudiencesAudienceKeyValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.audiences>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audiences>['validate']['put']>[1]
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
  const mutationDefaults = getPutV1AudiencesAudienceKeyValidateMutationOptions<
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

export function getV1TagsQueryKey() {
  return ['v1', '/v1/tags'] as const
}

export function getV1TagsQueryOptions(options?: Parameters<typeof client.v1.tags.get>[0]) {
  return {
    queryKey: getV1TagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Tags<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tags.get({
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

export function getPutV1PreferenceCenterResetMutationKey() {
  return ['v1', '/v1/preference_center/reset', 'PUT'] as const
}

export function getPutV1PreferenceCenterResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.preference_center.reset.put>[0]
      options?: Parameters<typeof client.v1.preference_center.reset.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PreferenceCenterResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.preference_center.reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PreferenceCenterReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.preference_center.reset.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.preference_center.reset.put>[0]
            options?: Parameters<typeof client.v1.preference_center.reset.put>[1]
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
  const mutationDefaults = getPutV1PreferenceCenterResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ApiKeysExchangeMutationKey() {
  return ['v1', '/v1/api_keys/exchange', 'POST'] as const
}

export function getPostV1ApiKeysExchangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.api_keys.exchange.post>[0]
      options?: Parameters<typeof client.v1.api_keys.exchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApiKeysExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.api_keys.exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApiKeysExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.api_keys.exchange.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.api_keys.exchange.post>[0]
            options?: Parameters<typeof client.v1.api_keys.exchange.post>[1]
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
  const mutationDefaults = getPostV1ApiKeysExchangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks/{id}', toValue(params), keyArgs] as const
}

export function getV1WebhooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WebhooksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WebhooksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/{id}', 'PUT'] as const
}

export function getPutV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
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
  const mutationDefaults = getPutV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WarehouseSyncsWarehouseSyncKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}', toValue(params), keyArgs] as const
}

export function getV1WarehouseSyncsWarehouseSyncKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WarehouseSyncsWarehouseSyncKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .warehouse_syncs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WarehouseSyncsWarehouseSyncKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WarehouseSyncsWarehouseSyncKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WarehouseSyncsWarehouseSyncKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .warehouse_syncs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyMutationKey() {
  return ['v1', '/v1/warehouse_syncs/{warehouse_sync_key}', 'PUT'] as const
}

export function getPutV1WarehouseSyncsWarehouseSyncKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WarehouseSyncsWarehouseSyncKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.warehouse_syncs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WarehouseSyncsWarehouseSyncKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.warehouse_syncs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.warehouse_syncs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouse_syncs>['put']>[1]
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
  const mutationDefaults = getPutV1WarehouseSyncsWarehouseSyncKeyMutationOptions<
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

export function getPostV1GoalsGoalKeyCloneMutationKey() {
  return ['v1', '/v1/goals/{goal_key}/clone', 'POST'] as const
}

export function getPostV1GoalsGoalKeyCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GoalsGoalKeyCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.goals(toValue(params)).clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GoalsGoalKeyClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['clone']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.goals>['clone']['post']>[1]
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
  const mutationDefaults = getPostV1GoalsGoalKeyCloneMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1WorkflowsWorkflowKeyActivateMutationKey() {
  return ['v1', '/v1/workflows/{workflow_key}/activate', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowKeyActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowKeyActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(toValue(params)).activate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowKeyActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['activate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['activate']['put']>[1]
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
  const mutationDefaults = getPutV1WorkflowsWorkflowKeyActivateMutationOptions<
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

export function getV1ChannelsChannelKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channels>[0]>,
) {
  return ['v1', '/v1/channels/{channel_key}', toValue(params)] as const
}

export function getV1ChannelsChannelKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channels>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.channels>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ChannelsChannelKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .channels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChannelsChannelKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.channels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChannelsChannelKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChannelsChannelKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .channels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmailLayoutsQueryKey(
  options?: Parameters<typeof client.v1.email_layouts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email_layouts', keyArgs] as const
}

export function getV1EmailLayoutsQueryOptions(
  options?: Parameters<typeof client.v1.email_layouts.get>[0],
) {
  return {
    queryKey: getV1EmailLayoutsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email_layouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailLayouts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email_layouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.email_layouts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EmailLayoutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.email_layouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailLayoutsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email_layouts.get({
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

export function getV1SourceProvidersKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.source_providers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/source_providers/{key}', toValue(params), keyArgs] as const
}

export function getV1SourceProvidersKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.source_providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourceProvidersKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .source_providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourceProvidersKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.source_providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourceProvidersKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.source_providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourceProvidersKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .source_providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BranchesBranchSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.branches>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/branches/{branch_slug}', toValue(params), keyArgs] as const
}

export function getV1BranchesBranchSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.branches>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BranchesBranchSlugQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .branches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BranchesBranchSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.branches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BranchesBranchSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.branches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BranchesBranchSlugQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .branches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1BranchesBranchSlugMutationKey() {
  return ['v1', '/v1/branches/{branch_slug}', 'POST'] as const
}

export function getPostV1BranchesBranchSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.branches>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.branches>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BranchesBranchSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.branches(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BranchesBranchSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.branches>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.branches>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.branches>['post']>[1]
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
  const mutationDefaults = getPostV1BranchesBranchSlugMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1BranchesBranchSlugMutationKey() {
  return ['v1', '/v1/branches/{branch_slug}', 'DELETE'] as const
}

export function getDeleteV1BranchesBranchSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BranchesBranchSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.branches(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BranchesBranchSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.branches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.branches>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.branches>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BranchesBranchSlugMutationOptions<TError, TOnMutateResult>(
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

export function getV1SourcesKeyLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources/{key}/logs', toValue(params), keyArgs] as const
}

export function getV1SourcesKeyLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.sources>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourcesKeyLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .sources(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourcesKeyLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sources>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourcesKeyLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.sources>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourcesKeyLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .sources(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1GoalsGoalKeyAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.goals>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/goals/{goal_key}/attachments', toValue(params), keyArgs] as const
}

export function getV1GoalsGoalKeyAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.goals>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1GoalsGoalKeyAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .goals(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1GoalsGoalKeyAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.goals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.goals>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GoalsGoalKeyAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.goals>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1GoalsGoalKeyAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .goals(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
