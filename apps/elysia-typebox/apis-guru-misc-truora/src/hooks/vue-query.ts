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

export function getPostV1BehaviorMutationKey() {
  return ['v1', '/v1/behavior', 'POST'] as const
}

export function getPostV1BehaviorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.behavior.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.behavior.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.behavior.post>[0]
      options?: Parameters<typeof client.v1.behavior.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BehaviorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.behavior.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Behavior<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.behavior.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.behavior.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.behavior.post>[0]
            options?: Parameters<typeof client.v1.behavior.post>[1]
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
  const mutationDefaults = getPostV1BehaviorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ChecksQueryKey(options?: Parameters<typeof client.v1.checks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/checks', keyArgs] as const
}

export function getV1ChecksQueryOptions(options?: Parameters<typeof client.v1.checks.get>[0]) {
  return {
    queryKey: getV1ChecksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Checks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.checks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.checks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.checks.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ChecksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.checks.get({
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

export function getPostV1ChecksMutationKey() {
  return ['v1', '/v1/checks', 'POST'] as const
}

export function getPostV1ChecksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.checks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.checks.post>[0]
      options?: Parameters<typeof client.v1.checks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Checks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.checks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.checks.post>[0]
            options?: Parameters<typeof client.v1.checks.post>[1]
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
  const mutationDefaults = getPostV1ChecksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ChecksHealthQueryKey(
  options?: Parameters<typeof client.v1.checks.health.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/checks/health', keyArgs] as const
}

export function getV1ChecksHealthQueryOptions(
  options?: Parameters<typeof client.v1.checks.health.get>[0],
) {
  return {
    queryKey: getV1ChecksHealthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.checks.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChecksHealth<
  TData = Extract<Awaited<ReturnType<typeof client.v1.checks.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.checks.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.checks.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.checks.health.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ChecksHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.checks.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ChecksHealthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.checks.health.get({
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

export function getV1ChecksCheckIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
) {
  return ['v1', '/v1/checks/{check_id}', toValue(params)] as const
}

export function getV1ChecksCheckIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.checks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ChecksCheckIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .checks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChecksCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.checks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChecksCheckIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.checks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChecksCheckIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .checks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ChecksCheckIdDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.checks>['details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/checks/{check_id}/details', toValue(params), keyArgs] as const
}

export function getV1ChecksCheckIdDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.checks>['details']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ChecksCheckIdDetailsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .checks(toValue(params))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChecksCheckIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['details']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChecksCheckIdDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.checks>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChecksCheckIdDetailsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .checks(toValue(params))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ChecksCheckIdPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/checks/{check_id}/pdf', toValue(params), keyArgs] as const
}

export function getV1ChecksCheckIdPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ChecksCheckIdPdfQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .checks(toValue(params))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ChecksCheckIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ChecksCheckIdPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChecksCheckIdPdfQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .checks(toValue(params))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ChecksCheckIdPdfMutationKey() {
  return ['v1', '/v1/checks/{check_id}/pdf', 'POST'] as const
}

export function getPostV1ChecksCheckIdPdfMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChecksCheckIdPdfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.checks(toValue(params)).pdf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ChecksCheckIdPdf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.checks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.checks>['pdf']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.checks>['pdf']['post']>[1]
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
  const mutationDefaults = getPostV1ChecksCheckIdPdfMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigQueryKey(options?: Parameters<typeof client.v1.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/config', keyArgs] as const
}

export function getV1ConfigQueryOptions(options?: Parameters<typeof client.v1.config.get>[0]) {
  return {
    queryKey: getV1ConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.config.get({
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

export function getPutV1ConfigMutationKey() {
  return ['v1', '/v1/config', 'PUT'] as const
}

export function getPutV1ConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.config.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.config.put>[0]
      options?: Parameters<typeof client.v1.config.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Config<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.config.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.config.put>[0]
            options?: Parameters<typeof client.v1.config.put>[1]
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
  const mutationDefaults = getPutV1ConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ConfigMutationKey() {
  return ['v1', '/v1/config', 'POST'] as const
}

export function getPostV1ConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.config.post>[0]
      options?: Parameters<typeof client.v1.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Config<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.config.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.config.post>[0]
            options?: Parameters<typeof client.v1.config.post>[1]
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
  const mutationDefaults = getPostV1ConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ConfigMutationKey() {
  return ['v1', '/v1/config', 'DELETE'] as const
}

export function getDeleteV1ConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.config.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.config.delete>[0]
      options: Parameters<typeof client.v1.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Config<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.config.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.config.delete>[0]
            options: Parameters<typeof client.v1.config.delete>[1]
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
  const mutationDefaults = getDeleteV1ConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ContinuousChecksQueryKey() {
  return ['v1', '/v1/continuous-checks'] as const
}

export function getV1ContinuousChecksQueryOptions(
  options?: Parameters<(typeof client.v1)['continuous-checks']['get']>[0],
) {
  return {
    queryKey: getV1ContinuousChecksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['continuous-checks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ContinuousChecks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['continuous-checks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['continuous-checks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['continuous-checks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['continuous-checks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ContinuousChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['continuous-checks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ContinuousChecksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['continuous-checks'].get({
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

export function getPostV1ContinuousChecksMutationKey() {
  return ['v1', '/v1/continuous-checks', 'POST'] as const
}

export function getPostV1ContinuousChecksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['continuous-checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['continuous-checks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['continuous-checks']['post']>[0]
      options?: Parameters<(typeof client.v1)['continuous-checks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContinuousChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['continuous-checks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContinuousChecks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['continuous-checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['continuous-checks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['continuous-checks']['post']>[0]
            options?: Parameters<(typeof client.v1)['continuous-checks']['post']>[1]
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
  const mutationDefaults = getPostV1ContinuousChecksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ContinuousChecksContinuousCheckIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
) {
  return ['v1', '/v1/continuous-checks/{continuous_check_id}', toValue(params)] as const
}

export function getV1ContinuousChecksContinuousCheckIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ContinuousChecksContinuousCheckIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['continuous-checks'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ContinuousChecksContinuousCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ContinuousChecksContinuousCheckIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ContinuousChecksContinuousCheckIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['continuous-checks'](toValue(params)).get({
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

export function getPutV1ContinuousChecksContinuousCheckIdMutationKey() {
  return ['v1', '/v1/continuous-checks/{continuous_check_id}', 'PUT'] as const
}

export function getPutV1ContinuousChecksContinuousCheckIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ContinuousChecksContinuousCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['continuous-checks'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ContinuousChecksContinuousCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['put']>[1]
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
  const mutationDefaults = getPutV1ContinuousChecksContinuousCheckIdMutationOptions<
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

export function getV1ContinuousChecksContinuousCheckIdHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
) {
  return ['v1', '/v1/continuous-checks/{continuous_check_id}/history', toValue(params)] as const
}

export function getV1ContinuousChecksContinuousCheckIdHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ContinuousChecksContinuousCheckIdHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['continuous-checks'](toValue(params)).history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ContinuousChecksContinuousCheckIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['continuous-checks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['continuous-checks']>['history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ContinuousChecksContinuousCheckIdHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['continuous-checks']>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ContinuousChecksContinuousCheckIdHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['continuous-checks'](toValue(params)).history.get({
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

export function getV1HooksQueryKey() {
  return ['v1', '/v1/hooks'] as const
}

export function getV1HooksQueryOptions(options?: Parameters<typeof client.v1.hooks.get>[0]) {
  return {
    queryKey: getV1HooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.hooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Hooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.hooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.hooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV1HooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.hooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1HooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.hooks.get({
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

export function getPostV1HooksMutationKey() {
  return ['v1', '/v1/hooks', 'POST'] as const
}

export function getPostV1HooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.hooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hooks.post>[0]
      options?: Parameters<typeof client.v1.hooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Hooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.hooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.hooks.post>[0]
            options?: Parameters<typeof client.v1.hooks.post>[1]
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
  const mutationDefaults = getPostV1HooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1HooksHookIdMutationKey() {
  return ['v1', '/v1/hooks/{hook_id}', 'PUT'] as const
}

export function getPutV1HooksHookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.hooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.hooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.hooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1HooksHookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1HooksHookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.hooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.hooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.hooks>['put']>[1]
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
  const mutationDefaults = getPutV1HooksHookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1HooksHookIdMutationKey() {
  return ['v1', '/v1/hooks/{hook_id}', 'DELETE'] as const
}

export function getDeleteV1HooksHookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.hooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.hooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.hooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1HooksHookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1HooksHookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.hooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.hooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.hooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.hooks>['delete']>[1]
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
  const mutationDefaults = getDeleteV1HooksHookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ReportsQueryKey(options?: Parameters<typeof client.v1.reports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reports', keyArgs] as const
}

export function getV1ReportsQueryOptions(options?: Parameters<typeof client.v1.reports.get>[0]) {
  return {
    queryKey: getV1ReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Reports<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.reports.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reports.get({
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

export function getPostV1ReportsMutationKey() {
  return ['v1', '/v1/reports', 'POST'] as const
}

export function getPostV1ReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.reports.post>[0]
      options?: Parameters<typeof client.v1.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Reports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.reports.post>[0]
            options?: Parameters<typeof client.v1.reports.post>[1]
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
  const mutationDefaults = getPostV1ReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports>[0]>,
) {
  return ['v1', '/v1/reports/{report_id}', toValue(params)] as const
}

export function getV1ReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReportsReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.reports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ReportsReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ReportsReportIdUploadMutationKey() {
  return ['v1', '/v1/reports/{report_id}/upload', 'POST'] as const
}

export function getPostV1ReportsReportIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reports>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.reports>['upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.reports>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ReportsReportIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.reports(toValue(params)).upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ReportsReportIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reports>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reports>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.reports>['upload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.reports>['upload']['post']>[1]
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
  const mutationDefaults = getPostV1ReportsReportIdUploadMutationOptions<TError, TOnMutateResult>(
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
