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

export function getHumanLoopsKey() {
  return ['human-loops'] as const
}

export function getHumanLoopsFlowDefinitionArnKey() {
  return ['human-loops#FlowDefinitionArn'] as const
}

export function getHumanLoopsHumanLoopNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['human-loops']>[0]>,
) {
  return ['human-loops', '/human-loops/{HumanLoopName}', toValue(params)] as const
}

export function getHumanLoopsHumanLoopNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['human-loops']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['human-loops']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHumanLoopsHumanLoopNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['human-loops'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHumanLoopsHumanLoopName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['human-loops']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHumanLoopsHumanLoopNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['human-loops']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHumanLoopsHumanLoopNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['human-loops'](toValue(params)).get({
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

export function getDeleteHumanLoopsHumanLoopNameMutationKey() {
  return ['human-loops', '/human-loops/{HumanLoopName}', 'DELETE'] as const
}

export function getDeleteHumanLoopsHumanLoopNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['human-loops']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHumanLoopsHumanLoopNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['human-loops'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHumanLoopsHumanLoopName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['human-loops']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[1]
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
  const mutationDefaults = getDeleteHumanLoopsHumanLoopNameMutationOptions<TError, TOnMutateResult>(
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

export function getHumanLoopsFlowDefinitionArnQueryKey(
  options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['human-loops#FlowDefinitionArn', '/human-loops#FlowDefinitionArn', keyArgs] as const
}

export function getHumanLoopsFlowDefinitionArnQueryOptions(
  options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0],
) {
  return {
    queryKey: getHumanLoopsFlowDefinitionArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['human-loops#FlowDefinitionArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHumanLoopsFlowDefinitionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHumanLoopsFlowDefinitionArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHumanLoopsFlowDefinitionArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['human-loops#FlowDefinitionArn'].get({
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

export function getPostHumanLoopsMutationKey() {
  return ['human-loops', '/human-loops', 'POST'] as const
}

export function getPostHumanLoopsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['human-loops']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['human-loops']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['human-loops']['post']>[0]
      options?: Parameters<(typeof client)['human-loops']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHumanLoopsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['human-loops'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHumanLoops<
  TError = Exclude<Awaited<ReturnType<(typeof client)['human-loops']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['human-loops']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['human-loops']['post']>[0]
            options?: Parameters<(typeof client)['human-loops']['post']>[1]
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
  const mutationDefaults = getPostHumanLoopsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHumanLoopsStopMutationKey() {
  return ['human-loops', '/human-loops/stop', 'POST'] as const
}

export function getPostHumanLoopsStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['human-loops']['stop']['post']>[0]
      options?: Parameters<(typeof client)['human-loops']['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHumanLoopsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['human-loops'].stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHumanLoopsStop<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['human-loops']['stop']['post']>[0]
            options?: Parameters<(typeof client)['human-loops']['stop']['post']>[1]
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
  const mutationDefaults = getPostHumanLoopsStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
