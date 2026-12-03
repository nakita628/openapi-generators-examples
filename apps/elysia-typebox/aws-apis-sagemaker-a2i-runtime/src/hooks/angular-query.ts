import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getHumanLoopsKey() {
  return ['human-loops'] as const
}

export function getHumanLoopsFlowDefinitionArnKey() {
  return ['human-loops#FlowDefinitionArn'] as const
}

export function getHumanLoopsHumanLoopNameQueryKey(
  params: Parameters<(typeof client)['human-loops']>[0],
) {
  return ['human-loops', '/human-loops/{HumanLoopName}', params] as const
}

export function getHumanLoopsHumanLoopNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['human-loops']>[0],
  options?: Parameters<ReturnType<(typeof client)['human-loops']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHumanLoopsHumanLoopNameQueryKey>
  >({
    queryKey: getHumanLoopsHumanLoopNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['human-loops'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectHumanLoopsHumanLoopName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['human-loops']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHumanLoopsHumanLoopNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['human-loops']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHumanLoopsHumanLoopNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<(typeof client)['human-loops']>[0]) {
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
      const { data, error } = await client['human-loops'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteHumanLoopsHumanLoopName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['human-loops']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteHumanLoopsHumanLoopNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getHumanLoopsFlowDefinitionArnQueryKey(
  options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['human-loops#FlowDefinitionArn', '/human-loops#FlowDefinitionArn', keyArgs] as const
}

export function getHumanLoopsFlowDefinitionArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHumanLoopsFlowDefinitionArnQueryKey>
  >({
    queryKey: getHumanLoopsFlowDefinitionArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['human-loops#FlowDefinitionArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectHumanLoopsFlowDefinitionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHumanLoopsFlowDefinitionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHumanLoopsFlowDefinitionArnQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostHumanLoops<
  TError = Exclude<Awaited<ReturnType<(typeof client)['human-loops']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHumanLoopsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostHumanLoopsStop<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHumanLoopsStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
