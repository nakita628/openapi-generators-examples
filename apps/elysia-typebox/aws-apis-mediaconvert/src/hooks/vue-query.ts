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

export function get_20170829Key() {
  return ['2017-08-29'] as const
}

export function getPost20170829CertificatesMutationKey() {
  return ['2017-08-29', '/2017-08-29/certificates', 'POST'] as const
}

export function getPost20170829CertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829CertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Certificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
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
  const mutationDefaults = getPost20170829CertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobs']>[0]>,
) {
  return ['2017-08-29', '/2017-08-29/jobs/{id}', toValue(params)] as const
}

export function get20170829JobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobs']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20170829JobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29']
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20170829JobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829JobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20170829JobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29']
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20170829JobsIdMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobs/{id}', 'DELETE'] as const
}

export function getDelete20170829JobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829JobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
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
  const mutationDefaults = getDelete20170829JobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobsQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/jobs', keyArgs] as const
}

export function get20170829JobsQueryOptions(
  options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0],
) {
  return {
    queryKey: get20170829JobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29'].jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20170829Jobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829JobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20170829JobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29'].jobs.get({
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

export function getPost20170829JobsMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobs', 'POST'] as const
}

export function getPost20170829JobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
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
  const mutationDefaults = getPost20170829JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobTemplatesQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/jobTemplates', keyArgs] as const
}

export function get20170829JobTemplatesQueryOptions(
  options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0],
) {
  return {
    queryKey: get20170829JobTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29'].jobTemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20170829JobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829JobTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20170829JobTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29'].jobTemplates.get({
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

export function getPost20170829JobTemplatesMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates', 'POST'] as const
}

export function getPost20170829JobTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829JobTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829JobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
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
  const mutationDefaults = getPost20170829JobTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829PresetsQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/presets', keyArgs] as const
}

export function get20170829PresetsQueryOptions(
  options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0],
) {
  return {
    queryKey: get20170829PresetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29'].presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20170829Presets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829PresetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20170829PresetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29'].presets.get({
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

export function getPost20170829PresetsMutationKey() {
  return ['2017-08-29', '/2017-08-29/presets', 'POST'] as const
}

export function getPost20170829PresetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829PresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].presets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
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
  const mutationDefaults = getPost20170829PresetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829QueuesQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/queues', keyArgs] as const
}

export function get20170829QueuesQueryOptions(
  options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0],
) {
  return {
    queryKey: get20170829QueuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29'].queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20170829Queues<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829QueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20170829QueuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29'].queues.get({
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

export function getPost20170829QueuesMutationKey() {
  return ['2017-08-29', '/2017-08-29/queues', 'POST'] as const
}

export function getPost20170829QueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829QueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Queues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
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
  const mutationDefaults = getPost20170829QueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobTemplatesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>,
) {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', toValue(params)] as const
}

export function get20170829JobTemplatesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20170829JobTemplatesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29']
        .jobTemplates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20170829JobTemplatesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829JobTemplatesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20170829JobTemplatesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29']
          .jobTemplates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20170829JobTemplatesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', 'PUT'] as const
}

export function getPut20170829JobTemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829JobTemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29']
        .jobTemplates(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829JobTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']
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
  const mutationDefaults = getPut20170829JobTemplatesNameMutationOptions<TError, TOnMutateResult>(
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

export function getDelete20170829JobTemplatesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', 'DELETE'] as const
}

export function getDelete20170829JobTemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829JobTemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29']
        .jobTemplates(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829JobTemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']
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
  const mutationDefaults = getDelete20170829JobTemplatesNameMutationOptions<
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

export function get20170829PolicyQueryKey() {
  return ['2017-08-29', '/2017-08-29/policy'] as const
}

export function get20170829PolicyQueryOptions(
  options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0],
) {
  return {
    queryKey: get20170829PolicyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29'].policy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20170829Policy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829PolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20170829PolicyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29'].policy.get({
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

export function getPut20170829PolicyMutationKey() {
  return ['2017-08-29', '/2017-08-29/policy', 'PUT'] as const
}

export function getPut20170829PolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829PolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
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
  const mutationDefaults = getPut20170829PolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829PolicyMutationKey() {
  return ['2017-08-29', '/2017-08-29/policy', 'DELETE'] as const
}

export function getDelete20170829PolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829PolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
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
  const mutationDefaults = getDelete20170829PolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829PresetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>,
) {
  return ['2017-08-29', '/2017-08-29/presets/{name}', toValue(params)] as const
}

export function get20170829PresetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20170829PresetsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29']
        .presets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20170829PresetsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829PresetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20170829PresetsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29']
          .presets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20170829PresetsNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/presets/{name}', 'PUT'] as const
}

export function getPut20170829PresetsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829PresetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].presets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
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
  const mutationDefaults = getPut20170829PresetsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829PresetsNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/presets/{name}', 'DELETE'] as const
}

export function getDelete20170829PresetsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829PresetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29']
        .presets(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['presets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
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
  const mutationDefaults = getDelete20170829PresetsNameMutationOptions<TError, TOnMutateResult>(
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

export function get20170829QueuesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>,
) {
  return ['2017-08-29', '/2017-08-29/queues/{name}', toValue(params)] as const
}

export function get20170829QueuesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20170829QueuesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29']
        .queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20170829QueuesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829QueuesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20170829QueuesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29']
          .queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20170829QueuesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/queues/{name}', 'PUT'] as const
}

export function getPut20170829QueuesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829QueuesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].queues(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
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
  const mutationDefaults = getPut20170829QueuesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829QueuesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/queues/{name}', 'DELETE'] as const
}

export function getDelete20170829QueuesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829QueuesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29']
        .queues(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['queues']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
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
  const mutationDefaults = getDelete20170829QueuesNameMutationOptions<TError, TOnMutateResult>(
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

export function getPost20170829EndpointsMutationKey() {
  return ['2017-08-29', '/2017-08-29/endpoints', 'POST'] as const
}

export function getPost20170829EndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829EndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Endpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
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
  const mutationDefaults = getPost20170829EndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829CertificatesArnMutationKey() {
  return ['2017-08-29', '/2017-08-29/certificates/{arn}', 'DELETE'] as const
}

export function getDelete20170829CertificatesArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['certificates']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829CertificatesArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29']
        .certificates(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829CertificatesArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['certificates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']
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
  const mutationDefaults = getDelete20170829CertificatesArnMutationOptions<TError, TOnMutateResult>(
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

export function get20170829TagsArnQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['tags']>[0]>,
) {
  return ['2017-08-29', '/2017-08-29/tags/{arn}', toValue(params)] as const
}

export function get20170829TagsArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20170829TagsArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2017-08-29']
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20170829TagsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20170829TagsArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20170829TagsArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2017-08-29']
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20170829TagsArnMutationKey() {
  return ['2017-08-29', '/2017-08-29/tags/{arn}', 'PUT'] as const
}

export function getPut20170829TagsArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['tags']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829TagsArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].tags(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829TagsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2017-08-29']['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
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
  const mutationDefaults = getPut20170829TagsArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20170829TagsMutationKey() {
  return ['2017-08-29', '/2017-08-29/tags', 'POST'] as const
}

export function getPost20170829TagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Tags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
            options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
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
  const mutationDefaults = getPost20170829TagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
