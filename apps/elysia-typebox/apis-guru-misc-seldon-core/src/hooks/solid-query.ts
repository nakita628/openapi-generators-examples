import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAggregateKey() {
  return ['aggregate'] as const
}

export function getPredictKey() {
  return ['predict'] as const
}

export function getRouteKey() {
  return ['route'] as const
}

export function getSendFeedbackKey() {
  return ['send-feedback'] as const
}

export function getTransformInputKey() {
  return ['transform-input'] as const
}

export function getTransformOutputKey() {
  return ['transform-output'] as const
}

export function getAggregateQueryKey(options: Parameters<typeof client.aggregate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregate', '/aggregate', keyArgs] as const
}

export function getAggregateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.get>>['error'], null>,
>(options: Parameters<typeof client.aggregate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAggregateQueryKey>
  >({
    queryKey: getAggregateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAggregate<
  TData = Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAggregateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAggregateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAggregateMutationKey() {
  return ['aggregate', '/aggregate', 'POST'] as const
}

export function getPostAggregateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.aggregate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.aggregate.post>[0]
      options?: Parameters<typeof client.aggregate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAggregateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aggregate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAggregate<
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.aggregate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.aggregate.post>[0]
            options?: Parameters<typeof client.aggregate.post>[1]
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
    const mutationDefaults = getPostAggregateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPredictQueryKey(options: Parameters<typeof client.predict.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict', keyArgs] as const
}

export function getPredictQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.get>>['error'], null>,
>(options: Parameters<typeof client.predict.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictQueryKey>
  >({
    queryKey: getPredictQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predict.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPredict<
  TData = Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPredictQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predict.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPredictQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPredictMutationKey() {
  return ['predict', '/predict', 'POST'] as const
}

export function getPostPredictMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.predict.post>[0]
      options?: Parameters<typeof client.predict.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPredictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predict.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPredict<
  TError = Exclude<Awaited<ReturnType<typeof client.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.predict.post>[0]
            options?: Parameters<typeof client.predict.post>[1]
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
    const mutationDefaults = getPostPredictMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRouteQueryKey(options: Parameters<typeof client.route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route', keyArgs] as const
}

export function getRouteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(options: Parameters<typeof client.route.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteQueryKey>
  >({
    queryKey: getRouteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRouteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRouteMutationKey() {
  return ['route', '/route', 'POST'] as const
}

export function getPostRouteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.route.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.route.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.route.post>[0]
      options?: Parameters<typeof client.route.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRoute<
  TError = Exclude<Awaited<ReturnType<typeof client.route.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.route.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.route.post>[0]
            options?: Parameters<typeof client.route.post>[1]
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
    const mutationDefaults = getPostRouteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSendFeedbackQueryKey(
  options: Parameters<(typeof client)['send-feedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['send-feedback', '/send-feedback', keyArgs] as const
}

export function getSendFeedbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['send-feedback']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['send-feedback']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendFeedbackQueryKey>
  >({
    queryKey: getSendFeedbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['send-feedback'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSendFeedback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSendFeedbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['send-feedback']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSendFeedbackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSendFeedbackMutationKey() {
  return ['send-feedback', '/send-feedback', 'POST'] as const
}

export function getPostSendFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['send-feedback']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['send-feedback']['post']>[0]
      options?: Parameters<(typeof client)['send-feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['send-feedback'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendFeedback<
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['send-feedback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['send-feedback']['post']>[0]
            options?: Parameters<(typeof client)['send-feedback']['post']>[1]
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
    const mutationDefaults = getPostSendFeedbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransformInputQueryKey(
  options: Parameters<(typeof client)['transform-input']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transform-input', '/transform-input', keyArgs] as const
}

export function getTransformInputQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['transform-input']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransformInputQueryKey>
  >({
    queryKey: getTransformInputQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['transform-input'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransformInput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransformInputQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-input']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTransformInputQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTransformInputMutationKey() {
  return ['transform-input', '/transform-input', 'POST'] as const
}

export function getPostTransformInputMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['transform-input']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['transform-input']['post']>[0]
      options?: Parameters<(typeof client)['transform-input']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransformInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['transform-input'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransformInput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transform-input']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['transform-input']['post']>[0]
            options?: Parameters<(typeof client)['transform-input']['post']>[1]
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
    const mutationDefaults = getPostTransformInputMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransformOutputQueryKey(
  options: Parameters<(typeof client)['transform-output']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transform-output', '/transform-output', keyArgs] as const
}

export function getTransformOutputQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['transform-output']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransformOutputQueryKey>
  >({
    queryKey: getTransformOutputQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['transform-output'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransformOutput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransformOutputQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-output']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTransformOutputQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTransformOutputMutationKey() {
  return ['transform-output', '/transform-output', 'POST'] as const
}

export function getPostTransformOutputMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['transform-output']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['transform-output']['post']>[0]
      options?: Parameters<(typeof client)['transform-output']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransformOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['transform-output'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransformOutput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transform-output']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['transform-output']['post']>[0]
            options?: Parameters<(typeof client)['transform-output']['post']>[1]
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
    const mutationDefaults = getPostTransformOutputMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
