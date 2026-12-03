import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useAggregate<
  TData = Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAggregateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAggregateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAggregate<
  TData = Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aggregate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAggregateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAggregateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.aggregate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.aggregate.post>[0]
          options?: Parameters<typeof client.aggregate.post>[1]
        },
        TOnMutateResult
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

export function usePredict<
  TData = Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPredictQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePredict<
  TData = Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predict.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPredictQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.predict.post>[0]
          options?: Parameters<typeof client.predict.post>[1]
        },
        TOnMutateResult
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

export function useRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.route.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.route.post>[0]
          options?: Parameters<typeof client.route.post>[1]
        },
        TOnMutateResult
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

export function useSendFeedback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['send-feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSendFeedbackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendFeedback<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['send-feedback']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['send-feedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['send-feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSendFeedbackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function useTransformInput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformInputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-input']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTransformInputQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransformInput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-input']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['transform-input']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformInputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-input']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTransformInputQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function useTransformOutput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTransformOutputQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransformOutput<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['transform-output']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['transform-output']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['transform-output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTransformOutputQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
