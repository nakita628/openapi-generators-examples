import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getAggregateQueryOptions(options: Parameters<typeof client.aggregate.get>[0]) {
  return {
    queryKey: getAggregateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aggregate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAggregate<
  TData = Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
          ReturnType<typeof getAggregateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAggregateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aggregate.get({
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

export function usePostAggregate<
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.aggregate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.aggregate.post>[0]
            options?: Parameters<typeof client.aggregate.post>[1]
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
  const mutationDefaults = getPostAggregateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPredictQueryKey(options: Parameters<typeof client.predict.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict', keyArgs] as const
}

export function getPredictQueryOptions(options: Parameters<typeof client.predict.get>[0]) {
  return {
    queryKey: getPredictQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.predict.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePredict<
  TData = Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
          ReturnType<typeof getPredictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPredictQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.predict.get({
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

export function usePostPredict<
  TError = Exclude<Awaited<ReturnType<typeof client.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.predict.post>[0]
            options?: Parameters<typeof client.predict.post>[1]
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
  const mutationDefaults = getPostPredictMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRouteQueryKey(options: Parameters<typeof client.route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route', keyArgs] as const
}

export function getRouteQueryOptions(options: Parameters<typeof client.route.get>[0]) {
  return {
    queryKey: getRouteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.route.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
          ReturnType<typeof getRouteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRouteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.route.get({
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

export function usePostRoute<
  TError = Exclude<Awaited<ReturnType<typeof client.route.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.route.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.route.post>[0]
            options?: Parameters<typeof client.route.post>[1]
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
  const mutationDefaults = getPostRouteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSendFeedbackQueryKey(
  options: Parameters<(typeof client)['send-feedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['send-feedback', '/send-feedback', keyArgs] as const
}

export function getSendFeedbackQueryOptions(
  options: Parameters<(typeof client)['send-feedback']['get']>[0],
) {
  return {
    queryKey: getSendFeedbackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['send-feedback'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSendFeedback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSendFeedbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['send-feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSendFeedbackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['send-feedback'].get({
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

export function usePostSendFeedback<
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSendFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransformInputQueryKey(
  options: Parameters<(typeof client)['transform-input']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transform-input', '/transform-input', keyArgs] as const
}

export function getTransformInputQueryOptions(
  options: Parameters<(typeof client)['transform-input']['get']>[0],
) {
  return {
    queryKey: getTransformInputQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['transform-input'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransformInput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransformInputQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-input']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransformInputQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['transform-input'].get({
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

export function usePostTransformInput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransformInputMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransformOutputQueryKey(
  options: Parameters<(typeof client)['transform-output']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transform-output', '/transform-output', keyArgs] as const
}

export function getTransformOutputQueryOptions(
  options: Parameters<(typeof client)['transform-output']['get']>[0],
) {
  return {
    queryKey: getTransformOutputQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['transform-output'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransformOutput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransformOutputQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransformOutputQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['transform-output'].get({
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

export function usePostTransformOutput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransformOutputMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
