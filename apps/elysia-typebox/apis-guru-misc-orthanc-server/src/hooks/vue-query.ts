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

export function getChangesKey() {
  return ['changes'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getInstancesKey() {
  return ['instances'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getModalitiesKey() {
  return ['modalities'] as const
}

export function getPatientsKey() {
  return ['patients'] as const
}

export function getPeersKey() {
  return ['peers'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getQueriesKey() {
  return ['queries'] as const
}

export function getSeriesKey() {
  return ['series'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getStorageCommitmentKey() {
  return ['storage-commitment'] as const
}

export function getStudiesKey() {
  return ['studies'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getToolsKey() {
  return ['tools'] as const
}

export function getChangesQueryKey(options?: Parameters<typeof client.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes', keyArgs] as const
}

export function getChangesQueryOptions(options?: Parameters<typeof client.changes.get>[0]) {
  return {
    queryKey: getChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          ReturnType<typeof getChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.changes.get({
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

export function getDeleteChangesMutationKey() {
  return ['changes', '/changes', 'DELETE'] as const
}

export function getDeleteChangesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changes.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.changes.delete>[0]
      options?: Parameters<typeof client.changes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChanges<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changes.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.changes.delete>[0]
            options?: Parameters<typeof client.changes.delete>[1]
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
  const mutationDefaults = getDeleteChangesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportsQueryKey(options?: Parameters<typeof client.exports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports', keyArgs] as const
}

export function getExportsQueryOptions(options?: Parameters<typeof client.exports.get>[0]) {
  return {
    queryKey: getExportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExports<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
          ReturnType<typeof getExportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exports.get({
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

export function getDeleteExportsMutationKey() {
  return ['exports', '/exports', 'DELETE'] as const
}

export function getDeleteExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.exports.delete>[0]
      options?: Parameters<typeof client.exports.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExports<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.exports.delete>[0]
            options?: Parameters<typeof client.exports.delete>[1]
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
  const mutationDefaults = getDeleteExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstancesQueryKey(options?: Parameters<typeof client.instances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances', keyArgs] as const
}

export function getInstancesQueryOptions(options?: Parameters<typeof client.instances.get>[0]) {
  return {
    queryKey: getInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInstances<
  TData = Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
          ReturnType<typeof getInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.instances.get({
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

export function getPostInstancesMutationKey() {
  return ['instances', '/instances', 'POST'] as const
}

export function getPostInstancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.instances.post>[0]
      options?: Parameters<typeof client.instances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.instances.post>[0]
            options?: Parameters<typeof client.instances.post>[1]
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
  const mutationDefaults = getPostInstancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstancesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}', toValue(params), keyArgs] as const
}

export function getInstancesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInstancesIdMutationKey() {
  return ['instances', '/instances/{id}', 'DELETE'] as const
}

export function getDeleteInstancesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.instances>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.instances>['delete']>[1]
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
  const mutationDefaults = getDeleteInstancesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInstancesIdAnonymizeMutationKey() {
  return ['instances', '/instances/{id}/anonymize', 'POST'] as const
}

export function getPostInstancesIdAnonymizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['anonymize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['anonymize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instances>['anonymize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdAnonymizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['anonymize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instances>['anonymize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.instances>['anonymize']['post']>[1]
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
  const mutationDefaults = getPostInstancesIdAnonymizeMutationOptions<TError, TOnMutateResult>(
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

export function getInstancesIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/attachments', toValue(params), keyArgs] as const
}

export function getInstancesIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutInstancesIdAttachmentsNameMutationKey() {
  return ['instances', '/instances/{id}/attachments/{name}', 'PUT'] as const
}

export function getPutInstancesIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstancesIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstancesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['put']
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
  const mutationDefaults = getPutInstancesIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteInstancesIdAttachmentsNameMutationKey() {
  return ['instances', '/instances/{id}/attachments/{name}', 'DELETE'] as const
}

export function getDeleteInstancesIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancesIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']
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
  const mutationDefaults = getDeleteInstancesIdAttachmentsNameMutationOptions<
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

export function getPostInstancesIdAttachmentsNameCompressMutationKey() {
  return ['instances', '/instances/{id}/attachments/{name}/compress', 'POST'] as const
}

export function getPostInstancesIdAttachmentsNameCompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdAttachmentsNameCompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']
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
  const mutationDefaults = getPostInstancesIdAttachmentsNameCompressMutationOptions<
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

export function getInstancesIdAttachmentsNameCompressedDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/compressed-data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameCompressedDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameCompressedDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameCompressedData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameCompressedDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdAttachmentsNameCompressedDataQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          ['compressed-data'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameCompressedMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/compressed-md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameCompressedMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameCompressedMd5<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameCompressedMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          ['compressed-md5'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameCompressedSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/compressed-size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameCompressedSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameCompressedSize<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameCompressedSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdAttachmentsNameCompressedSizeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          ['compressed-size'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/info',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameInfoQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameInfo<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameInfoQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          .info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameIsCompressedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/is-compressed',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameIsCompressedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameIsCompressedQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameIsCompressed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instances>['attachments']
                >['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameIsCompressedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameIsCompressedQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          ['is-compressed'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameMd5<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          .md5.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdAttachmentsNameSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdAttachmentsNameSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdAttachmentsNameSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdAttachmentsNameSize<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdAttachmentsNameSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdAttachmentsNameSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .attachments(toValue(params2))
          .size.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesIdAttachmentsNameUncompressMutationKey() {
  return ['instances', '/instances/{id}/attachments/{name}/uncompress', 'POST'] as const
}

export function getPostInstancesIdAttachmentsNameUncompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdAttachmentsNameUncompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdAttachmentsNameUncompress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['uncompress']['post']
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
  const mutationDefaults = getPostInstancesIdAttachmentsNameUncompressMutationOptions<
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

export function getPostInstancesIdAttachmentsNameVerifyMd5MutationKey() {
  return ['instances', '/instances/{id}/attachments/{name}/verify-md5', 'POST'] as const
}

export function getPostInstancesIdAttachmentsNameVerifyMd5MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdAttachmentsNameVerifyMd5MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .attachments(toValue(params2))
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdAttachmentsNameVerifyMd5<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['attachments']>['verify-md5']['post']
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
  const mutationDefaults = getPostInstancesIdAttachmentsNameVerifyMd5MutationOptions<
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

export function getInstancesIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options: Parameters<ReturnType<typeof client.instances>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/content', toValue(params), keyArgs] as const
}

export function getInstancesIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options: Parameters<ReturnType<typeof client.instances>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdContentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .content.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.instances>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdContentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesIdExportMutationKey() {
  return ['instances', '/instances/{id}/export', 'POST'] as const
}

export function getPostInstancesIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instances>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instances>['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.instances>['export']['post']>[1]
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
  const mutationDefaults = getPostInstancesIdExportMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstancesIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{id}/file', toValue(params)] as const
}

export function getInstancesIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{id}/frames', toValue(params)] as const
}

export function getInstancesIdFramesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['frames']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFrames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['frames']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdFramesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
) {
  return ['instances', '/instances/{id}/frames/{frame}', toValue(params), toValue(params2)] as const
}

export function getInstancesIdFramesFrameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrame<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdFramesFrameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameImageInt16QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/image-int16',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameImageInt16QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameImageInt16QueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        ['image-int16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameImageInt16<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameImageInt16QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdFramesFrameImageInt16QueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          ['image-int16'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameImageUint16QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/image-uint16',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameImageUint16QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInstancesIdFramesFrameImageUint16QueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        ['image-uint16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameImageUint16<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameImageUint16QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdFramesFrameImageUint16QueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          ['image-uint16'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameImageUint8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/image-uint8',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameImageUint8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameImageUint8QueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        ['image-uint8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameImageUint8<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameImageUint8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdFramesFrameImageUint8QueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          ['image-uint8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameMatlabQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/frames/{frame}/matlab',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdFramesFrameMatlabQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameMatlabQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        .matlab.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameMatlab<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameMatlabQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdFramesFrameMatlabQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          .matlab.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameNumpyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/numpy',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameNumpyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameNumpyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        .numpy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameNumpy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameNumpyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdFramesFrameNumpyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          .numpy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFramePreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/preview',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFramePreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFramePreviewQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFramePreview<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFramePreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdFramesFramePreviewQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameRawQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/frames/{frame}/raw',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdFramesFrameRawQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameRawQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        .raw.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameRaw<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameRawQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdFramesFrameRawQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          .raw.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameRawGzQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/frames/{frame}/raw.gz',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdFramesFrameRawGzQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameRawGzQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        ['raw.gz'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameRawGz<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameRawGzQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdFramesFrameRawGzQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          ['raw.gz'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdFramesFrameRenderedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/rendered',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameRenderedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInstancesIdFramesFrameRenderedQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .frames(toValue(params2))
        .rendered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdFramesFrameRendered<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['frames']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdFramesFrameRenderedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInstancesIdFramesFrameRenderedQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .frames(toValue(params2))
          .rendered.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdHeaderQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['header']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/header', toValue(params), keyArgs] as const
}

export function getInstancesIdHeaderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['header']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdHeaderQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .header.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdHeader<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdHeaderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['header']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdHeaderQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .header.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdImageInt16QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['image-int16']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/image-int16', toValue(params), keyArgs] as const
}

export function getInstancesIdImageInt16QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['image-int16']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdImageInt16QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        ['image-int16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdImageInt16<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdImageInt16QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['image-int16']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdImageInt16QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          ['image-int16'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdImageUint16QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['image-uint16']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/image-uint16', toValue(params), keyArgs] as const
}

export function getInstancesIdImageUint16QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['image-uint16']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdImageUint16QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        ['image-uint16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdImageUint16<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdImageUint16QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['image-uint16']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdImageUint16QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          ['image-uint16'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdImageUint8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['image-uint8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/image-uint8', toValue(params), keyArgs] as const
}

export function getInstancesIdImageUint8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['image-uint8']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdImageUint8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        ['image-uint8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdImageUint8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdImageUint8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['image-uint8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdImageUint8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          ['image-uint8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdMatlabQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{id}/matlab', toValue(params)] as const
}

export function getInstancesIdMatlabQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['matlab']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdMatlabQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .matlab.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdMatlab<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdMatlabQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['matlab']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdMatlabQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .matlab.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/metadata', toValue(params), keyArgs] as const
}

export function getInstancesIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdMetadataNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
) {
  return [
    'instances',
    '/instances/{id}/metadata/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstancesIdMetadataNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdMetadataNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdMetadataNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdMetadataNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutInstancesIdMetadataNameMutationKey() {
  return ['instances', '/instances/{id}/metadata/{name}', 'PUT'] as const
}

export function getPutInstancesIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstancesIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .metadata(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstancesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['metadata']>['put']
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
  const mutationDefaults = getPutInstancesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteInstancesIdMetadataNameMutationKey() {
  return ['instances', '/instances/{id}/metadata/{name}', 'DELETE'] as const
}

export function getDeleteInstancesIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstancesIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstancesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instances>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']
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
  const mutationDefaults = getDeleteInstancesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostInstancesIdModifyMutationKey() {
  return ['instances', '/instances/{id}/modify', 'POST'] as const
}

export function getPostInstancesIdModifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['modify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['modify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instances>['modify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instances(toValue(params)).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['modify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instances>['modify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.instances>['modify']['post']>[1]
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
  const mutationDefaults = getPostInstancesIdModifyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstancesIdModuleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/module', toValue(params), keyArgs] as const
}

export function getInstancesIdModuleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['module']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdModuleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdModuleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['module']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdModuleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .module.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdNumpyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['numpy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/numpy', toValue(params), keyArgs] as const
}

export function getInstancesIdNumpyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['numpy']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdNumpyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .numpy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdNumpy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdNumpyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['numpy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdNumpyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .numpy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdPatientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/patient', toValue(params), keyArgs] as const
}

export function getInstancesIdPatientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['patient']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdPatientQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .patient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdPatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdPatientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['patient']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdPatientQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .patient.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{id}/pdf', toValue(params)] as const
}

export function getInstancesIdPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdPdfQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdPdfQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/preview', toValue(params), keyArgs] as const
}

export function getInstancesIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdPreviewQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdPreviewQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInstancesIdReconstructMutationKey() {
  return ['instances', '/instances/{id}/reconstruct', 'POST'] as const
}

export function getPostInstancesIdReconstructMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['reconstruct']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instances>['reconstruct']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instances>['reconstruct']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstancesIdReconstructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instances(toValue(params))
        .reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstancesIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['reconstruct']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.instances>['reconstruct']['post']>[0]
            options?: Parameters<ReturnType<typeof client.instances>['reconstruct']['post']>[1]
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
  const mutationDefaults = getPostInstancesIdReconstructMutationOptions<TError, TOnMutateResult>(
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

export function getInstancesIdRenderedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['rendered']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/rendered', toValue(params), keyArgs] as const
}

export function getInstancesIdRenderedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['rendered']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdRenderedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .rendered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdRendered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdRenderedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['rendered']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdRenderedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .rendered.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/series', toValue(params), keyArgs] as const
}

export function getInstancesIdSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdSimplifiedTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['simplified-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/simplified-tags', toValue(params), keyArgs] as const
}

export function getInstancesIdSimplifiedTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['simplified-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdSimplifiedTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        ['simplified-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdSimplifiedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdSimplifiedTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['simplified-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdSimplifiedTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          ['simplified-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
) {
  return ['instances', '/instances/{id}/statistics', toValue(params)] as const
}

export function getInstancesIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdStudyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/study', toValue(params), keyArgs] as const
}

export function getInstancesIdStudyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['study']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdStudyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdStudyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['study']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdStudyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .study.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstancesIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/tags', toValue(params), keyArgs] as const
}

export function getInstancesIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: Parameters<ReturnType<typeof client.instances>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstancesIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instances(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstancesIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstancesIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstancesIdTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instances(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions(options?: Parameters<typeof client.jobs.get>[0]) {
  return {
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs.get({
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

export function getJobsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return ['jobs', '/jobs/{id}', toValue(params)] as const
}

export function getJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostJobsIdCancelMutationKey() {
  return ['jobs', '/jobs/{id}/cancel', 'POST'] as const
}

export function getPostJobsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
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
  const mutationDefaults = getPostJobsIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsIdPauseMutationKey() {
  return ['jobs', '/jobs/{id}/pause', 'POST'] as const
}

export function getPostJobsIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(toValue(params)).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['pause']['post']>[1]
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
  const mutationDefaults = getPostJobsIdPauseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsIdResubmitMutationKey() {
  return ['jobs', '/jobs/{id}/resubmit', 'POST'] as const
}

export function getPostJobsIdResubmitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['resubmit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['resubmit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['resubmit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['resubmit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsIdResubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(toValue(params)).resubmit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsIdResubmit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['resubmit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['resubmit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['resubmit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['resubmit']['post']>[1]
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
  const mutationDefaults = getPostJobsIdResubmitMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsIdResumeMutationKey() {
  return ['jobs', '/jobs/{id}/resume', 'POST'] as const
}

export function getPostJobsIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(toValue(params)).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['resume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['resume']['post']>[1]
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
  const mutationDefaults = getPostJobsIdResumeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobsIdKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.jobs>>[0]>,
) {
  return ['jobs', '/jobs/{id}/{key}', toValue(params), toValue(params2)] as const
}

export function getJobsIdKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.jobs>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.jobs>>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsIdKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsIdKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.jobs>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsIdKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsIdKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getModalitiesQueryKey(options?: Parameters<typeof client.modalities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['modalities', '/modalities', keyArgs] as const
}

export function getModalitiesQueryOptions(options?: Parameters<typeof client.modalities.get>[0]) {
  return {
    queryKey: getModalitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.modalities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModalities<
  TData = Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modalities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
          ReturnType<typeof getModalitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modalities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModalitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.modalities.get({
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

export function getModalitiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
) {
  return ['modalities', '/modalities/{id}', toValue(params)] as const
}

export function getModalitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: Parameters<ReturnType<typeof client.modalities>['get']>[0],
) {
  return {
    queryKey: computed(() => getModalitiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .modalities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useModalitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModalitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.modalities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getModalitiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .modalities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutModalitiesIdMutationKey() {
  return ['modalities', '/modalities/{id}', 'PUT'] as const
}

export function getPutModalitiesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['put']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutModalitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutModalitiesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['put']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['put']>[1]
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
  const mutationDefaults = getPutModalitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteModalitiesIdMutationKey() {
  return ['modalities', '/modalities/{id}', 'DELETE'] as const
}

export function getDeleteModalitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.modalities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModalitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModalitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.modalities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['delete']>[1]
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
  const mutationDefaults = getDeleteModalitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModalitiesIdConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
) {
  return ['modalities', '/modalities/{id}/configuration', toValue(params)] as const
}

export function getModalitiesIdConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: Parameters<ReturnType<typeof client.modalities>['configuration']['get']>[0],
) {
  return {
    queryKey: computed(() => getModalitiesIdConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .modalities(toValue(params))
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useModalitiesIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModalitiesIdConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.modalities>['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getModalitiesIdConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .modalities(toValue(params))
          .configuration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModalitiesIdEchoMutationKey() {
  return ['modalities', '/modalities/{id}/echo', 'POST'] as const
}

export function getPostModalitiesIdEchoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['echo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['echo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['echo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['echo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdEchoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).echo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdEcho<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['echo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['echo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['echo']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['echo']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdEchoMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModalitiesIdFindMutationKey() {
  return ['modalities', '/modalities/{id}/find', 'POST'] as const
}

export function getPostModalitiesIdFindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['find']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['find']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['find']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdFind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['find']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['find']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['find']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdFindMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModalitiesIdFindInstanceMutationKey() {
  return ['modalities', '/modalities/{id}/find-instance', 'POST'] as const
}

export function getPostModalitiesIdFindInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-instance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['find-instance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['find-instance']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['find-instance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdFindInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['find-instance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdFindInstance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-instance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['find-instance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['find-instance']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['find-instance']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdFindInstanceMutationOptions<TError, TOnMutateResult>(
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

export function getPostModalitiesIdFindPatientMutationKey() {
  return ['modalities', '/modalities/{id}/find-patient', 'POST'] as const
}

export function getPostModalitiesIdFindPatientMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-patient']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['find-patient']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['find-patient']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['find-patient']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdFindPatientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['find-patient'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdFindPatient<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-patient']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['find-patient']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['find-patient']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['find-patient']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdFindPatientMutationOptions<TError, TOnMutateResult>(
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

export function getPostModalitiesIdFindSeriesMutationKey() {
  return ['modalities', '/modalities/{id}/find-series', 'POST'] as const
}

export function getPostModalitiesIdFindSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['find-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['find-series']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['find-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdFindSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['find-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdFindSeries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['find-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['find-series']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['find-series']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdFindSeriesMutationOptions<TError, TOnMutateResult>(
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

export function getPostModalitiesIdFindStudyMutationKey() {
  return ['modalities', '/modalities/{id}/find-study', 'POST'] as const
}

export function getPostModalitiesIdFindStudyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-study']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['find-study']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['find-study']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['find-study']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdFindStudyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['find-study'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdFindStudy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-study']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['find-study']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['find-study']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['find-study']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdFindStudyMutationOptions<TError, TOnMutateResult>(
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

export function getPostModalitiesIdFindWorklistMutationKey() {
  return ['modalities', '/modalities/{id}/find-worklist', 'POST'] as const
}

export function getPostModalitiesIdFindWorklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-worklist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['find-worklist']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['find-worklist']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['find-worklist']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdFindWorklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['find-worklist'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdFindWorklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-worklist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['find-worklist']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['find-worklist']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['find-worklist']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdFindWorklistMutationOptions<TError, TOnMutateResult>(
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

export function getPostModalitiesIdMoveMutationKey() {
  return ['modalities', '/modalities/{id}/move', 'POST'] as const
}

export function getPostModalitiesIdMoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['move']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdMove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['move']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['move']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['move']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdMoveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModalitiesIdQueryMutationKey() {
  return ['modalities', '/modalities/{id}/query', 'POST'] as const
}

export function getPostModalitiesIdQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['query']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdQueryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModalitiesIdStorageCommitmentMutationKey() {
  return ['modalities', '/modalities/{id}/storage-commitment', 'POST'] as const
}

export function getPostModalitiesIdStorageCommitmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.modalities>['storage-commitment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['storage-commitment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['storage-commitment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['storage-commitment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdStorageCommitmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['storage-commitment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdStorageCommitment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.modalities>['storage-commitment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['storage-commitment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['storage-commitment']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.modalities>['storage-commitment']['post']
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
  const mutationDefaults = getPostModalitiesIdStorageCommitmentMutationOptions<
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

export function getPostModalitiesIdStoreMutationKey() {
  return ['modalities', '/modalities/{id}/store', 'POST'] as const
}

export function getPostModalitiesIdStoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['store']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['store']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['store']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.modalities(toValue(params)).store.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['store']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['store']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['store']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdStoreMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModalitiesIdStoreStraightMutationKey() {
  return ['modalities', '/modalities/{id}/store-straight', 'POST'] as const
}

export function getPostModalitiesIdStoreStraightMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['store-straight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['store-straight']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.modalities>['store-straight']['post']>[0]
      options?: Parameters<ReturnType<typeof client.modalities>['store-straight']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModalitiesIdStoreStraightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .modalities(toValue(params))
        ['store-straight'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModalitiesIdStoreStraight<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['store-straight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.modalities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['store-straight']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.modalities>['store-straight']['post']>[0]
            options?: Parameters<ReturnType<typeof client.modalities>['store-straight']['post']>[1]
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
  const mutationDefaults = getPostModalitiesIdStoreStraightMutationOptions<TError, TOnMutateResult>(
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

export function getPatientsQueryKey(options?: Parameters<typeof client.patients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients', keyArgs] as const
}

export function getPatientsQueryOptions(options?: Parameters<typeof client.patients.get>[0]) {
  return {
    queryKey: getPatientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.patients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePatients<
  TData = Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.patients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
          ReturnType<typeof getPatientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.patients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPatientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.patients.get({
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

export function getPatientsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}', toValue(params), keyArgs] as const
}

export function getPatientsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePatientsIdMutationKey() {
  return ['patients', '/patients/{id}', 'DELETE'] as const
}

export function getDeletePatientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.patients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePatientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.patients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['delete']>[1]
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
  const mutationDefaults = getDeletePatientsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPatientsIdAnonymizeMutationKey() {
  return ['patients', '/patients/{id}/anonymize', 'POST'] as const
}

export function getPostPatientsIdAnonymizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['anonymize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.patients>['anonymize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['anonymize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdAnonymizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['anonymize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.patients>['anonymize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['anonymize']['post']>[1]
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
  const mutationDefaults = getPostPatientsIdAnonymizeMutationOptions<TError, TOnMutateResult>(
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

export function getPatientsIdArchiveQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['archive']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/archive', toValue(params), keyArgs] as const
}

export function getPatientsIdArchiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['archive']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdArchiveQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdArchiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['archive']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdArchiveQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .archive.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPatientsIdArchiveMutationKey() {
  return ['patients', '/patients/{id}/archive', 'POST'] as const
}

export function getPostPatientsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.patients>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.patients>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['archive']['post']>[1]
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
  const mutationDefaults = getPostPatientsIdArchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/attachments', toValue(params), keyArgs] as const
}

export function getPatientsIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPatientsIdAttachmentsNameMutationKey() {
  return ['patients', '/patients/{id}/attachments/{name}', 'PUT'] as const
}

export function getPutPatientsIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPatientsIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPatientsIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['put']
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
  const mutationDefaults = getPutPatientsIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePatientsIdAttachmentsNameMutationKey() {
  return ['patients', '/patients/{id}/attachments/{name}', 'DELETE'] as const
}

export function getDeletePatientsIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePatientsIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePatientsIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']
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
  const mutationDefaults = getDeletePatientsIdAttachmentsNameMutationOptions<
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

export function getPostPatientsIdAttachmentsNameCompressMutationKey() {
  return ['patients', '/patients/{id}/attachments/{name}/compress', 'POST'] as const
}

export function getPostPatientsIdAttachmentsNameCompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdAttachmentsNameCompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']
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
  const mutationDefaults = getPostPatientsIdAttachmentsNameCompressMutationOptions<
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

export function getPatientsIdAttachmentsNameCompressedDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/compressed-data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameCompressedDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameCompressedDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameCompressedData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameCompressedDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameCompressedDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          ['compressed-data'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameCompressedMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/compressed-md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameCompressedMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameCompressedMd5<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameCompressedMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          ['compressed-md5'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameCompressedSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/compressed-size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameCompressedSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameCompressedSize<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameCompressedSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          ['compressed-size'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/info',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameInfoQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameInfo<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameInfoQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          .info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameIsCompressedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/is-compressed',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameIsCompressedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameIsCompressedQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameIsCompressed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.patients>['attachments']
                >['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameIsCompressedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameIsCompressedQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          ['is-compressed'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameMd5<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          .md5.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdAttachmentsNameSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return [
    'patients',
    '/patients/{id}/attachments/{name}/size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPatientsIdAttachmentsNameSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPatientsIdAttachmentsNameSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdAttachmentsNameSize<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdAttachmentsNameSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdAttachmentsNameSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .attachments(toValue(params2))
          .size.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPatientsIdAttachmentsNameUncompressMutationKey() {
  return ['patients', '/patients/{id}/attachments/{name}/uncompress', 'POST'] as const
}

export function getPostPatientsIdAttachmentsNameUncompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdAttachmentsNameUncompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdAttachmentsNameUncompress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['uncompress']['post']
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
  const mutationDefaults = getPostPatientsIdAttachmentsNameUncompressMutationOptions<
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

export function getPostPatientsIdAttachmentsNameVerifyMd5MutationKey() {
  return ['patients', '/patients/{id}/attachments/{name}/verify-md5', 'POST'] as const
}

export function getPostPatientsIdAttachmentsNameVerifyMd5MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdAttachmentsNameVerifyMd5MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .attachments(toValue(params2))
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdAttachmentsNameVerifyMd5<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['attachments']>['verify-md5']['post']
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
  const mutationDefaults = getPostPatientsIdAttachmentsNameVerifyMd5MutationOptions<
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

export function getPatientsIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/instances', toValue(params), keyArgs] as const
}

export function getPatientsIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdInstancesTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['instances-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/instances-tags', toValue(params), keyArgs] as const
}

export function getPatientsIdInstancesTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['instances-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdInstancesTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        ['instances-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdInstancesTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdInstancesTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['instances-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdInstancesTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          ['instances-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/media', toValue(params), keyArgs] as const
}

export function getPatientsIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPatientsIdMediaMutationKey() {
  return ['patients', '/patients/{id}/media', 'POST'] as const
}

export function getPostPatientsIdMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.patients>['media']['post']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['media']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.patients>['media']['post']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['media']['post']>[1]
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
  const mutationDefaults = getPostPatientsIdMediaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatientsIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/metadata', toValue(params), keyArgs] as const
}

export function getPatientsIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdMetadataNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
) {
  return ['patients', '/patients/{id}/metadata/{name}', toValue(params), toValue(params2)] as const
}

export function getPatientsIdMetadataNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdMetadataNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdMetadataNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdMetadataNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPatientsIdMetadataNameMutationKey() {
  return ['patients', '/patients/{id}/metadata/{name}', 'PUT'] as const
}

export function getPutPatientsIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPatientsIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .metadata(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPatientsIdMetadataName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['metadata']>['put']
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
  const mutationDefaults = getPutPatientsIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePatientsIdMetadataNameMutationKey() {
  return ['patients', '/patients/{id}/metadata/{name}', 'DELETE'] as const
}

export function getDeletePatientsIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePatientsIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patients(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePatientsIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patients>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']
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
  const mutationDefaults = getDeletePatientsIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostPatientsIdModifyMutationKey() {
  return ['patients', '/patients/{id}/modify', 'POST'] as const
}

export function getPostPatientsIdModifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['modify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.patients>['modify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['modify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['modify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.patients>['modify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['modify']['post']>[1]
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
  const mutationDefaults = getPostPatientsIdModifyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatientsIdModuleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/module', toValue(params), keyArgs] as const
}

export function getPatientsIdModuleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['module']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdModuleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdModuleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['module']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdModuleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .module.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdProtectedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
) {
  return ['patients', '/patients/{id}/protected', toValue(params)] as const
}

export function getPatientsIdProtectedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['protected']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdProtectedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .protected.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdProtected<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdProtectedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['protected']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdProtectedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .protected.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPatientsIdProtectedMutationKey() {
  return ['patients', '/patients/{id}/protected', 'PUT'] as const
}

export function getPutPatientsIdProtectedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.patients>['protected']['put']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['protected']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPatientsIdProtectedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).protected.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPatientsIdProtected<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.patients>['protected']['put']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['protected']['put']>[1]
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
  const mutationDefaults = getPutPatientsIdProtectedMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPatientsIdReconstructMutationKey() {
  return ['patients', '/patients/{id}/reconstruct', 'POST'] as const
}

export function getPostPatientsIdReconstructMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['reconstruct']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.patients>['reconstruct']['post']>[0]
      options?: Parameters<ReturnType<typeof client.patients>['reconstruct']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientsIdReconstructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patients(toValue(params)).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientsIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['reconstruct']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.patients>['reconstruct']['post']>[0]
            options?: Parameters<ReturnType<typeof client.patients>['reconstruct']['post']>[1]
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
  const mutationDefaults = getPostPatientsIdReconstructMutationOptions<TError, TOnMutateResult>(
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

export function getPatientsIdSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/series', toValue(params), keyArgs] as const
}

export function getPatientsIdSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdSharedTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['shared-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/shared-tags', toValue(params), keyArgs] as const
}

export function getPatientsIdSharedTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['shared-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdSharedTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        ['shared-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdSharedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdSharedTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['shared-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdSharedTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          ['shared-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
) {
  return ['patients', '/patients/{id}/statistics', toValue(params)] as const
}

export function getPatientsIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientsIdStudiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['studies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/studies', toValue(params), keyArgs] as const
}

export function getPatientsIdStudiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.patients>['studies']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientsIdStudiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patients(toValue(params))
        .studies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientsIdStudies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientsIdStudiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['studies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientsIdStudiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patients(toValue(params))
          .studies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeersQueryKey(options?: Parameters<typeof client.peers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['peers', '/peers', keyArgs] as const
}

export function getPeersQueryOptions(options?: Parameters<typeof client.peers.get>[0]) {
  return {
    queryKey: getPeersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.peers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeers<
  TData = Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
          ReturnType<typeof getPeersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.peers.get({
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

export function getPeersIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>) {
  return ['peers', '/peers/{id}', toValue(params)] as const
}

export function getPeersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: Parameters<ReturnType<typeof client.peers>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .peers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.peers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .peers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPeersIdMutationKey() {
  return ['peers', '/peers/{id}', 'PUT'] as const
}

export function getPutPeersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.peers>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.peers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.peers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPeersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.peers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPeersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.peers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.peers>['put']>[1]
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
  const mutationDefaults = getPutPeersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePeersIdMutationKey() {
  return ['peers', '/peers/{id}', 'DELETE'] as const
}

export function getDeletePeersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.peers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.peers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.peers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePeersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.peers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePeersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.peers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.peers>['delete']>[1]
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
  const mutationDefaults = getDeletePeersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeersIdConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
) {
  return ['peers', '/peers/{id}/configuration', toValue(params)] as const
}

export function getPeersIdConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: Parameters<ReturnType<typeof client.peers>['configuration']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeersIdConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .peers(toValue(params))
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeersIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeersIdConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.peers>['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeersIdConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .peers(toValue(params))
          .configuration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPeersIdStoreMutationKey() {
  return ['peers', '/peers/{id}/store', 'POST'] as const
}

export function getPostPeersIdStoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.peers>['store']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.peers>['store']['post']>[0]
      options?: Parameters<ReturnType<typeof client.peers>['store']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeersIdStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.peers(toValue(params)).store.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPeersIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['store']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.peers>['store']['post']>[0]
            options?: Parameters<ReturnType<typeof client.peers>['store']['post']>[1]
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
  const mutationDefaults = getPostPeersIdStoreMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPeersIdStoreStraightMutationKey() {
  return ['peers', '/peers/{id}/store-straight', 'POST'] as const
}

export function getPostPeersIdStoreStraightMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['store-straight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.peers>['store-straight']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.peers>['store-straight']['post']>[0]
      options?: Parameters<ReturnType<typeof client.peers>['store-straight']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeersIdStoreStraightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .peers(toValue(params))
        ['store-straight'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPeersIdStoreStraight<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['store-straight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['store-straight']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.peers>['store-straight']['post']>[0]
            options?: Parameters<ReturnType<typeof client.peers>['store-straight']['post']>[1]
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
  const mutationDefaults = getPostPeersIdStoreStraightMutationOptions<TError, TOnMutateResult>(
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

export function getPeersIdSystemQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
) {
  return ['peers', '/peers/{id}/system', toValue(params)] as const
}

export function getPeersIdSystemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: Parameters<ReturnType<typeof client.peers>['system']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeersIdSystemQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .peers(toValue(params))
        .system.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeersIdSystem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.peers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeersIdSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.peers>['system']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeersIdSystemQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .peers(toValue(params))
          .system.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPluginsQueryKey() {
  return ['plugins', '/plugins'] as const
}

export function getPluginsQueryOptions(options?: Parameters<typeof client.plugins.get>[0]) {
  return {
    queryKey: getPluginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins.get({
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

export function getPluginsExplorerJsQueryKey() {
  return ['plugins', '/plugins/explorer.js'] as const
}

export function getPluginsExplorerJsQueryOptions(
  options?: Parameters<(typeof client.plugins)['explorer.js']['get']>[0],
) {
  return {
    queryKey: getPluginsExplorerJsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins['explorer.js'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsExplorerJs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsExplorerJsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.plugins)['explorer.js']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsExplorerJsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins['explorer.js'].get({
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

export function getPluginsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
) {
  return ['plugins', '/plugins/{id}', toValue(params)] as const
}

export function getPluginsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return {
    queryKey: computed(() => getPluginsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plugins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPluginsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plugins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueriesQueryKey() {
  return ['queries', '/queries'] as const
}

export function getQueriesQueryOptions(options?: Parameters<typeof client.queries.get>[0]) {
  return {
    queryKey: getQueriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.queries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
          ReturnType<typeof getQueriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.queries.get({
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

export function getQueriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
) {
  return ['queries', '/queries/{id}', toValue(params)] as const
}

export function getQueriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteQueriesIdMutationKey() {
  return ['queries', '/queries/{id}', 'DELETE'] as const
}

export function getDeleteQueriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.queries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.queries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQueriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queries(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQueriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.queries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.queries>['delete']>[1]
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
  const mutationDefaults = getDeleteQueriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueriesIdAnswersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries/{id}/answers', toValue(params), keyArgs] as const
}

export function getQueriesIdAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['answers']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueriesIdAnswersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesIdAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdAnswersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueriesIdAnswersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .answers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueriesIdAnswersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
) {
  return ['queries', '/queries/{id}/answers/{index}', toValue(params), toValue(params2)] as const
}

export function getQueriesIdAnswersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueriesIdAnswersIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesIdAnswersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdAnswersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueriesIdAnswersIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .answers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueriesIdAnswersIndexContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'queries',
    '/queries/{id}/answers/{index}/content',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getQueriesIdAnswersIndexContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getQueriesIdAnswersIndexContentQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers(toValue(params2))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesIdAnswersIndexContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdAnswersIndexContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getQueriesIdAnswersIndexContentQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .answers(toValue(params2))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostQueriesIdAnswersIndexQueryInstancesMutationKey() {
  return ['queries', '/queries/{id}/answers/{index}/query-instances', 'POST'] as const
}

export function getPostQueriesIdAnswersIndexQueryInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesIdAnswersIndexQueryInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers(toValue(params2))
        ['query-instances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesIdAnswersIndexQueryInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['query-instances']['post']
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
  const mutationDefaults = getPostQueriesIdAnswersIndexQueryInstancesMutationOptions<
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

export function getPostQueriesIdAnswersIndexQuerySeriesMutationKey() {
  return ['queries', '/queries/{id}/answers/{index}/query-series', 'POST'] as const
}

export function getPostQueriesIdAnswersIndexQuerySeriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesIdAnswersIndexQuerySeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers(toValue(params2))
        ['query-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesIdAnswersIndexQuerySeries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']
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
  const mutationDefaults = getPostQueriesIdAnswersIndexQuerySeriesMutationOptions<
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

export function getPostQueriesIdAnswersIndexQueryStudiesMutationKey() {
  return ['queries', '/queries/{id}/answers/{index}/query-studies', 'POST'] as const
}

export function getPostQueriesIdAnswersIndexQueryStudiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesIdAnswersIndexQueryStudiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers(toValue(params2))
        ['query-studies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesIdAnswersIndexQueryStudies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']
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
  const mutationDefaults = getPostQueriesIdAnswersIndexQueryStudiesMutationOptions<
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

export function getPostQueriesIdAnswersIndexRetrieveMutationKey() {
  return ['queries', '/queries/{id}/answers/{index}/retrieve', 'POST'] as const
}

export function getPostQueriesIdAnswersIndexRetrieveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesIdAnswersIndexRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queries(toValue(params))
        .answers(toValue(params2))
        .retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesIdAnswersIndexRetrieve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queries>['answers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']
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
  const mutationDefaults = getPostQueriesIdAnswersIndexRetrieveMutationOptions<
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

export function getQueriesIdLevelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
) {
  return ['queries', '/queries/{id}/level', toValue(params)] as const
}

export function getQueriesIdLevelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['level']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueriesIdLevelQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .level.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesIdLevel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdLevelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['level']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueriesIdLevelQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .level.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueriesIdModalityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
) {
  return ['queries', '/queries/{id}/modality', toValue(params)] as const
}

export function getQueriesIdModalityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['modality']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueriesIdModalityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .modality.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesIdModality<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdModalityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['modality']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueriesIdModalityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .modality.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueriesIdQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries/{id}/query', toValue(params), keyArgs] as const
}

export function getQueriesIdQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: Parameters<ReturnType<typeof client.queries>['query']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueriesIdQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queries(toValue(params))
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueriesIdQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesIdQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueriesIdQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queries(toValue(params))
          .query.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostQueriesIdRetrieveMutationKey() {
  return ['queries', '/queries/{id}/retrieve', 'POST'] as const
}

export function getPostQueriesIdRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.queries>['retrieve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.queries>['retrieve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesIdRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queries(toValue(params)).retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesIdRetrieve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['retrieve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.queries>['retrieve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.queries>['retrieve']['post']>[1]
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
  const mutationDefaults = getPostQueriesIdRetrieveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesQueryKey(options?: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions(options?: Parameters<typeof client.series.get>[0]) {
  return {
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.get({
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

export function getSeriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}', toValue(params), keyArgs] as const
}

export function getSeriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSeriesIdMutationKey() {
  return ['series', '/series/{id}', 'DELETE'] as const
}

export function getDeleteSeriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.series>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.series>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSeriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSeriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.series>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.series>['delete']>[1]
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
  const mutationDefaults = getDeleteSeriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSeriesIdAnonymizeMutationKey() {
  return ['series', '/series/{id}/anonymize', 'POST'] as const
}

export function getPostSeriesIdAnonymizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['anonymize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.series>['anonymize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.series>['anonymize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdAnonymizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series(toValue(params)).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['anonymize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.series>['anonymize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.series>['anonymize']['post']>[1]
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
  const mutationDefaults = getPostSeriesIdAnonymizeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesIdArchiveQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['archive']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/archive', toValue(params), keyArgs] as const
}

export function getSeriesIdArchiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['archive']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdArchiveQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdArchiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['archive']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdArchiveQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .archive.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSeriesIdArchiveMutationKey() {
  return ['series', '/series/{id}/archive', 'POST'] as const
}

export function getPostSeriesIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.series>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.series>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series(toValue(params)).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.series>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.series>['archive']['post']>[1]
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
  const mutationDefaults = getPostSeriesIdArchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/attachments', toValue(params), keyArgs] as const
}

export function getSeriesIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return ['series', '/series/{id}/attachments/{name}', toValue(params), toValue(params2)] as const
}

export function getSeriesIdAttachmentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSeriesIdAttachmentsNameMutationKey() {
  return ['series', '/series/{id}/attachments/{name}', 'PUT'] as const
}

export function getPutSeriesIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSeriesIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSeriesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['put']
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
  const mutationDefaults = getPutSeriesIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSeriesIdAttachmentsNameMutationKey() {
  return ['series', '/series/{id}/attachments/{name}', 'DELETE'] as const
}

export function getDeleteSeriesIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSeriesIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSeriesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['delete']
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
  const mutationDefaults = getDeleteSeriesIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostSeriesIdAttachmentsNameCompressMutationKey() {
  return ['series', '/series/{id}/attachments/{name}/compress', 'POST'] as const
}

export function getPostSeriesIdAttachmentsNameCompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdAttachmentsNameCompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']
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
  const mutationDefaults = getPostSeriesIdAttachmentsNameCompressMutationOptions<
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

export function getSeriesIdAttachmentsNameCompressedDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/compressed-data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameCompressedDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameCompressedDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameCompressedData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.series>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.series>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameCompressedDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameCompressedDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          ['compressed-data'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameCompressedMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/compressed-md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameCompressedMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameCompressedMd5<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameCompressedMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          ['compressed-md5'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameCompressedSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/compressed-size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameCompressedSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameCompressedSize<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.series>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.series>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameCompressedSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          ['compressed-size'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/info',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameInfoQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameInfoQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          .info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameIsCompressedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/is-compressed',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameIsCompressedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameIsCompressedQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameIsCompressed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameIsCompressedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameIsCompressedQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          ['is-compressed'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameMd5<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          .md5.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdAttachmentsNameSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return [
    'series',
    '/series/{id}/attachments/{name}/size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSeriesIdAttachmentsNameSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSeriesIdAttachmentsNameSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdAttachmentsNameSize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdAttachmentsNameSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdAttachmentsNameSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .attachments(toValue(params2))
          .size.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSeriesIdAttachmentsNameUncompressMutationKey() {
  return ['series', '/series/{id}/attachments/{name}/uncompress', 'POST'] as const
}

export function getPostSeriesIdAttachmentsNameUncompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdAttachmentsNameUncompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdAttachmentsNameUncompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']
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
  const mutationDefaults = getPostSeriesIdAttachmentsNameUncompressMutationOptions<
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

export function getPostSeriesIdAttachmentsNameVerifyMd5MutationKey() {
  return ['series', '/series/{id}/attachments/{name}/verify-md5', 'POST'] as const
}

export function getPostSeriesIdAttachmentsNameVerifyMd5MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdAttachmentsNameVerifyMd5MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .attachments(toValue(params2))
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdAttachmentsNameVerifyMd5<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']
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
  const mutationDefaults = getPostSeriesIdAttachmentsNameVerifyMd5MutationOptions<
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

export function getSeriesIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/instances', toValue(params), keyArgs] as const
}

export function getSeriesIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdInstancesTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['instances-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/instances-tags', toValue(params), keyArgs] as const
}

export function getSeriesIdInstancesTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['instances-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdInstancesTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        ['instances-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdInstancesTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdInstancesTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['instances-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdInstancesTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          ['instances-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/media', toValue(params), keyArgs] as const
}

export function getSeriesIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSeriesIdMediaMutationKey() {
  return ['series', '/series/{id}/media', 'POST'] as const
}

export function getPostSeriesIdMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.series>['media']['post']>[0]
      options?: Parameters<ReturnType<typeof client.series>['media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series(toValue(params)).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['media']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.series>['media']['post']>[0]
            options?: Parameters<ReturnType<typeof client.series>['media']['post']>[1]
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
  const mutationDefaults = getPostSeriesIdMediaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/metadata', toValue(params), keyArgs] as const
}

export function getSeriesIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdMetadataNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
) {
  return ['series', '/series/{id}/metadata/{name}', toValue(params), toValue(params2)] as const
}

export function getSeriesIdMetadataNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdMetadataNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdMetadataNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdMetadataNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSeriesIdMetadataNameMutationKey() {
  return ['series', '/series/{id}/metadata/{name}', 'PUT'] as const
}

export function getPutSeriesIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSeriesIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .metadata(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSeriesIdMetadataName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>[1]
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
  const mutationDefaults = getPutSeriesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSeriesIdMetadataNameMutationKey() {
  return ['series', '/series/{id}/metadata/{name}', 'DELETE'] as const
}

export function getDeleteSeriesIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSeriesIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .series(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSeriesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.series>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.series>['metadata']>['delete']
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
  const mutationDefaults = getDeleteSeriesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostSeriesIdModifyMutationKey() {
  return ['series', '/series/{id}/modify', 'POST'] as const
}

export function getPostSeriesIdModifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['modify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.series>['modify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.series>['modify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series(toValue(params)).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['modify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.series>['modify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.series>['modify']['post']>[1]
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
  const mutationDefaults = getPostSeriesIdModifyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesIdModuleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/module', toValue(params), keyArgs] as const
}

export function getSeriesIdModuleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['module']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdModuleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdModuleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['module']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdModuleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .module.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdNumpyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['numpy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/numpy', toValue(params), keyArgs] as const
}

export function getSeriesIdNumpyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['numpy']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdNumpyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .numpy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdNumpy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdNumpyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['numpy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdNumpyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .numpy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdOrderedSlicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
) {
  return ['series', '/series/{id}/ordered-slices', toValue(params)] as const
}

export function getSeriesIdOrderedSlicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['ordered-slices']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdOrderedSlicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        ['ordered-slices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdOrderedSlices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdOrderedSlicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['ordered-slices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdOrderedSlicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          ['ordered-slices'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdPatientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/patient', toValue(params), keyArgs] as const
}

export function getSeriesIdPatientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['patient']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdPatientQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .patient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdPatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdPatientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['patient']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdPatientQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .patient.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSeriesIdReconstructMutationKey() {
  return ['series', '/series/{id}/reconstruct', 'POST'] as const
}

export function getPostSeriesIdReconstructMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['reconstruct']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.series>['reconstruct']['post']>[0]
      options?: Parameters<ReturnType<typeof client.series>['reconstruct']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesIdReconstructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series(toValue(params)).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['reconstruct']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.series>['reconstruct']['post']>[0]
            options?: Parameters<ReturnType<typeof client.series>['reconstruct']['post']>[1]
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
  const mutationDefaults = getPostSeriesIdReconstructMutationOptions<TError, TOnMutateResult>(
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

export function getSeriesIdSharedTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['shared-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/shared-tags', toValue(params), keyArgs] as const
}

export function getSeriesIdSharedTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['shared-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdSharedTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        ['shared-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdSharedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdSharedTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['shared-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdSharedTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          ['shared-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
) {
  return ['series', '/series/{id}/statistics', toValue(params)] as const
}

export function getSeriesIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesIdStudyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/study', toValue(params), keyArgs] as const
}

export function getSeriesIdStudyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['study']['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesIdStudyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesIdStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesIdStudyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['study']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesIdStudyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .study.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatisticsQueryKey() {
  return ['statistics', '/statistics'] as const
}

export function getStatisticsQueryOptions(options?: Parameters<typeof client.statistics.get>[0]) {
  return {
    queryKey: getStatisticsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
          ReturnType<typeof getStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.get({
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

export function getStorageCommitmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['storage-commitment']>[0]>,
) {
  return ['storage-commitment', '/storage-commitment/{id}', toValue(params)] as const
}

export function getStorageCommitmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['storage-commitment']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['storage-commitment']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStorageCommitmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['storage-commitment'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStorageCommitmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['storage-commitment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageCommitmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['storage-commitment']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStorageCommitmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['storage-commitment'](toValue(params)).get({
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

export function getPostStorageCommitmentIdRemoveMutationKey() {
  return ['storage-commitment', '/storage-commitment/{id}/remove', 'POST'] as const
}

export function getPostStorageCommitmentIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['storage-commitment']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStorageCommitmentIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['storage-commitment'](toValue(params)).remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostStorageCommitmentIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['storage-commitment']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['storage-commitment']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['storage-commitment']>['remove']['post']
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
  const mutationDefaults = getPostStorageCommitmentIdRemoveMutationOptions<TError, TOnMutateResult>(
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

export function getStudiesQueryKey(options?: Parameters<typeof client.studies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies', keyArgs] as const
}

export function getStudiesQueryOptions(options?: Parameters<typeof client.studies.get>[0]) {
  return {
    queryKey: getStudiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.studies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStudies<
  TData = Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.studies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
          ReturnType<typeof getStudiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.studies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStudiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.studies.get({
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

export function getStudiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}', toValue(params), keyArgs] as const
}

export function getStudiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteStudiesIdMutationKey() {
  return ['studies', '/studies/{id}', 'DELETE'] as const
}

export function getDeleteStudiesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.studies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStudiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStudiesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.studies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['delete']>[1]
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
  const mutationDefaults = getDeleteStudiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStudiesIdAnonymizeMutationKey() {
  return ['studies', '/studies/{id}/anonymize', 'POST'] as const
}

export function getPostStudiesIdAnonymizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['anonymize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['anonymize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['anonymize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdAnonymizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['anonymize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['anonymize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['anonymize']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdAnonymizeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStudiesIdArchiveQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['archive']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/archive', toValue(params), keyArgs] as const
}

export function getStudiesIdArchiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['archive']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdArchiveQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdArchiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['archive']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdArchiveQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .archive.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStudiesIdArchiveMutationKey() {
  return ['studies', '/studies/{id}/archive', 'POST'] as const
}

export function getPostStudiesIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['archive']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdArchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/attachments', toValue(params), keyArgs] as const
}

export function getStudiesIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return ['studies', '/studies/{id}/attachments/{name}', toValue(params), toValue(params2)] as const
}

export function getStudiesIdAttachmentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutStudiesIdAttachmentsNameMutationKey() {
  return ['studies', '/studies/{id}/attachments/{name}', 'PUT'] as const
}

export function getPutStudiesIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStudiesIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStudiesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['put']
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
  const mutationDefaults = getPutStudiesIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteStudiesIdAttachmentsNameMutationKey() {
  return ['studies', '/studies/{id}/attachments/{name}', 'DELETE'] as const
}

export function getDeleteStudiesIdAttachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStudiesIdAttachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStudiesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']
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
  const mutationDefaults = getDeleteStudiesIdAttachmentsNameMutationOptions<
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

export function getPostStudiesIdAttachmentsNameCompressMutationKey() {
  return ['studies', '/studies/{id}/attachments/{name}/compress', 'POST'] as const
}

export function getPostStudiesIdAttachmentsNameCompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdAttachmentsNameCompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']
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
  const mutationDefaults = getPostStudiesIdAttachmentsNameCompressMutationOptions<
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

export function getStudiesIdAttachmentsNameCompressedDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/compressed-data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameCompressedDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameCompressedDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameCompressedData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.studies>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.studies>['attachments']
                >['compressed-data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameCompressedDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameCompressedDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          ['compressed-data'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameCompressedMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/compressed-md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameCompressedMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameCompressedMd5<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.studies>['attachments']
                >['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.studies>['attachments']
                >['compressed-md5']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameCompressedMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameCompressedMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          ['compressed-md5'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameCompressedSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/compressed-size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameCompressedSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameCompressedSize<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.studies>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.studies>['attachments']
                >['compressed-size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameCompressedSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameCompressedSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          ['compressed-size'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/data',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameDataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameDataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/info',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameInfoQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameInfo<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameInfoQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          .info.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameIsCompressedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/is-compressed',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameIsCompressedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameIsCompressedQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameIsCompressed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameIsCompressedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameIsCompressedQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          ['is-compressed'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameMd5QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/md5',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameMd5QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameMd5QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameMd5<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameMd5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameMd5QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          .md5.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdAttachmentsNameSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return [
    'studies',
    '/studies/{id}/attachments/{name}/size',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStudiesIdAttachmentsNameSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStudiesIdAttachmentsNameSizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdAttachmentsNameSize<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdAttachmentsNameSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdAttachmentsNameSizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .attachments(toValue(params2))
          .size.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStudiesIdAttachmentsNameUncompressMutationKey() {
  return ['studies', '/studies/{id}/attachments/{name}/uncompress', 'POST'] as const
}

export function getPostStudiesIdAttachmentsNameUncompressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdAttachmentsNameUncompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdAttachmentsNameUncompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']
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
  const mutationDefaults = getPostStudiesIdAttachmentsNameUncompressMutationOptions<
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

export function getPostStudiesIdAttachmentsNameVerifyMd5MutationKey() {
  return ['studies', '/studies/{id}/attachments/{name}/verify-md5', 'POST'] as const
}

export function getPostStudiesIdAttachmentsNameVerifyMd5MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdAttachmentsNameVerifyMd5MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .attachments(toValue(params2))
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdAttachmentsNameVerifyMd5<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']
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
  const mutationDefaults = getPostStudiesIdAttachmentsNameVerifyMd5MutationOptions<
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

export function getStudiesIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/instances', toValue(params), keyArgs] as const
}

export function getStudiesIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdInstancesTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['instances-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/instances-tags', toValue(params), keyArgs] as const
}

export function getStudiesIdInstancesTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['instances-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdInstancesTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        ['instances-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdInstancesTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdInstancesTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['instances-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdInstancesTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          ['instances-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/media', toValue(params), keyArgs] as const
}

export function getStudiesIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStudiesIdMediaMutationKey() {
  return ['studies', '/studies/{id}/media', 'POST'] as const
}

export function getPostStudiesIdMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['media']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['media']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['media']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['media']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdMediaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStudiesIdMergeMutationKey() {
  return ['studies', '/studies/{id}/merge', 'POST'] as const
}

export function getPostStudiesIdMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['merge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['merge']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdMergeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStudiesIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/metadata', toValue(params), keyArgs] as const
}

export function getStudiesIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdMetadataNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
) {
  return ['studies', '/studies/{id}/metadata/{name}', toValue(params), toValue(params2)] as const
}

export function getStudiesIdMetadataNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdMetadataNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdMetadataNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdMetadataNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutStudiesIdMetadataNameMutationKey() {
  return ['studies', '/studies/{id}/metadata/{name}', 'PUT'] as const
}

export function getPutStudiesIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStudiesIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .metadata(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStudiesIdMetadataName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['metadata']>['put']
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
  const mutationDefaults = getPutStudiesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteStudiesIdMetadataNameMutationKey() {
  return ['studies', '/studies/{id}/metadata/{name}', 'DELETE'] as const
}

export function getDeleteStudiesIdMetadataNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStudiesIdMetadataNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .studies(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStudiesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.studies>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']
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
  const mutationDefaults = getDeleteStudiesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostStudiesIdModifyMutationKey() {
  return ['studies', '/studies/{id}/modify', 'POST'] as const
}

export function getPostStudiesIdModifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['modify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['modify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['modify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['modify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['modify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['modify']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdModifyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStudiesIdModuleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/module', toValue(params), keyArgs] as const
}

export function getStudiesIdModuleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['module']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdModuleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdModuleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['module']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdModuleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .module.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdModulePatientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['module-patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/module-patient', toValue(params), keyArgs] as const
}

export function getStudiesIdModulePatientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['module-patient']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdModulePatientQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        ['module-patient'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdModulePatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdModulePatientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['module-patient']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdModulePatientQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          ['module-patient'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdPatientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/patient', toValue(params), keyArgs] as const
}

export function getStudiesIdPatientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['patient']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdPatientQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .patient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdPatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdPatientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['patient']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdPatientQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .patient.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStudiesIdReconstructMutationKey() {
  return ['studies', '/studies/{id}/reconstruct', 'POST'] as const
}

export function getPostStudiesIdReconstructMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['reconstruct']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['reconstruct']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['reconstruct']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdReconstructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['reconstruct']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['reconstruct']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['reconstruct']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdReconstructMutationOptions<TError, TOnMutateResult>(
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

export function getStudiesIdSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/series', toValue(params), keyArgs] as const
}

export function getStudiesIdSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['series']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .series.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiesIdSharedTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['shared-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/shared-tags', toValue(params), keyArgs] as const
}

export function getStudiesIdSharedTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['shared-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdSharedTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        ['shared-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdSharedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdSharedTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['shared-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdSharedTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          ['shared-tags'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStudiesIdSplitMutationKey() {
  return ['studies', '/studies/{id}/split', 'POST'] as const
}

export function getPostStudiesIdSplitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['split']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['split']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.studies>['split']['post']>[0]
      options?: Parameters<ReturnType<typeof client.studies>['split']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStudiesIdSplitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.studies(toValue(params)).split.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStudiesIdSplit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['split']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['split']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.studies>['split']['post']>[0]
            options?: Parameters<ReturnType<typeof client.studies>['split']['post']>[1]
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
  const mutationDefaults = getPostStudiesIdSplitMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStudiesIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
) {
  return ['studies', '/studies/{id}/statistics', toValue(params)] as const
}

export function getStudiesIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: Parameters<ReturnType<typeof client.studies>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiesIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studies(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiesIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiesIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studies(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSystemQueryKey() {
  return ['system', '/system'] as const
}

export function getSystemQueryOptions(options?: Parameters<typeof client.system.get>[0]) {
  return {
    queryKey: getSystemQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystem<
  TData = Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.get({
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

export function getToolsQueryKey() {
  return ['tools', '/tools'] as const
}

export function getToolsQueryOptions(options?: Parameters<typeof client.tools.get>[0]) {
  return {
    queryKey: getToolsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          ReturnType<typeof getToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools.get({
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

export function getToolsAcceptedTransferSyntaxesQueryKey() {
  return ['tools', '/tools/accepted-transfer-syntaxes'] as const
}

export function getToolsAcceptedTransferSyntaxesQueryOptions(
  options?: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['get']>[0],
) {
  return {
    queryKey: getToolsAcceptedTransferSyntaxesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['accepted-transfer-syntaxes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsAcceptedTransferSyntaxes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsAcceptedTransferSyntaxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsAcceptedTransferSyntaxesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['accepted-transfer-syntaxes'].get({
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

export function getPutToolsAcceptedTransferSyntaxesMutationKey() {
  return ['tools', '/tools/accepted-transfer-syntaxes', 'PUT'] as const
}

export function getPutToolsAcceptedTransferSyntaxesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['put']>[0]
      options?: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsAcceptedTransferSyntaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['accepted-transfer-syntaxes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsAcceptedTransferSyntaxes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['put']>[0]
            options?: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['put']>[1]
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
  const mutationDefaults = getPutToolsAcceptedTransferSyntaxesMutationOptions<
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

export function getPostToolsBulkAnonymizeMutationKey() {
  return ['tools', '/tools/bulk-anonymize', 'POST'] as const
}

export function getPostToolsBulkAnonymizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['bulk-anonymize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['bulk-anonymize']['post']>[0]
      options?: Parameters<(typeof client.tools)['bulk-anonymize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsBulkAnonymizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['bulk-anonymize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsBulkAnonymize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['bulk-anonymize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['bulk-anonymize']['post']>[0]
            options?: Parameters<(typeof client.tools)['bulk-anonymize']['post']>[1]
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
  const mutationDefaults = getPostToolsBulkAnonymizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsBulkContentMutationKey() {
  return ['tools', '/tools/bulk-content', 'POST'] as const
}

export function getPostToolsBulkContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['bulk-content']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['bulk-content']['post']>[0]
      options?: Parameters<(typeof client.tools)['bulk-content']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsBulkContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['bulk-content'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsBulkContent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['bulk-content']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['bulk-content']['post']>[0]
            options?: Parameters<(typeof client.tools)['bulk-content']['post']>[1]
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
  const mutationDefaults = getPostToolsBulkContentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsBulkDeleteMutationKey() {
  return ['tools', '/tools/bulk-delete', 'POST'] as const
}

export function getPostToolsBulkDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['bulk-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['bulk-delete']['post']>[0]
      options?: Parameters<(typeof client.tools)['bulk-delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['bulk-delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsBulkDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['bulk-delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['bulk-delete']['post']>[0]
            options?: Parameters<(typeof client.tools)['bulk-delete']['post']>[1]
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
  const mutationDefaults = getPostToolsBulkDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsBulkModifyMutationKey() {
  return ['tools', '/tools/bulk-modify', 'POST'] as const
}

export function getPostToolsBulkModifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['bulk-modify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['bulk-modify']['post']>[0]
      options?: Parameters<(typeof client.tools)['bulk-modify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsBulkModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['bulk-modify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsBulkModify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['bulk-modify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['bulk-modify']['post']>[0]
            options?: Parameters<(typeof client.tools)['bulk-modify']['post']>[1]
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
  const mutationDefaults = getPostToolsBulkModifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsCreateArchiveMutationKey() {
  return ['tools', '/tools/create-archive', 'POST'] as const
}

export function getPostToolsCreateArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['create-archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['create-archive']['post']>[0]
      options?: Parameters<(typeof client.tools)['create-archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsCreateArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['create-archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsCreateArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['create-archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['create-archive']['post']>[0]
            options?: Parameters<(typeof client.tools)['create-archive']['post']>[1]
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
  const mutationDefaults = getPostToolsCreateArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsCreateDicomMutationKey() {
  return ['tools', '/tools/create-dicom', 'POST'] as const
}

export function getPostToolsCreateDicomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-dicom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['create-dicom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['create-dicom']['post']>[0]
      options?: Parameters<(typeof client.tools)['create-dicom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsCreateDicomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['create-dicom'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsCreateDicom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-dicom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['create-dicom']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['create-dicom']['post']>[0]
            options?: Parameters<(typeof client.tools)['create-dicom']['post']>[1]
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
  const mutationDefaults = getPostToolsCreateDicomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsCreateMediaMutationKey() {
  return ['tools', '/tools/create-media', 'POST'] as const
}

export function getPostToolsCreateMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['create-media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['create-media']['post']>[0]
      options?: Parameters<(typeof client.tools)['create-media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsCreateMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['create-media'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsCreateMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['create-media']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['create-media']['post']>[0]
            options?: Parameters<(typeof client.tools)['create-media']['post']>[1]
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
  const mutationDefaults = getPostToolsCreateMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsCreateMediaExtendedMutationKey() {
  return ['tools', '/tools/create-media-extended', 'POST'] as const
}

export function getPostToolsCreateMediaExtendedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-media-extended']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['create-media-extended']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['create-media-extended']['post']>[0]
      options?: Parameters<(typeof client.tools)['create-media-extended']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsCreateMediaExtendedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['create-media-extended'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsCreateMediaExtended<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-media-extended']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['create-media-extended']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['create-media-extended']['post']>[0]
            options?: Parameters<(typeof client.tools)['create-media-extended']['post']>[1]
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
  const mutationDefaults = getPostToolsCreateMediaExtendedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsDefaultEncodingQueryKey() {
  return ['tools', '/tools/default-encoding'] as const
}

export function getToolsDefaultEncodingQueryOptions(
  options?: Parameters<(typeof client.tools)['default-encoding']['get']>[0],
) {
  return {
    queryKey: getToolsDefaultEncodingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['default-encoding'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsDefaultEncoding<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsDefaultEncodingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['default-encoding']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsDefaultEncodingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['default-encoding'].get({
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

export function getPutToolsDefaultEncodingMutationKey() {
  return ['tools', '/tools/default-encoding', 'PUT'] as const
}

export function getPutToolsDefaultEncodingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['default-encoding']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['default-encoding']['put']>[0]
      options?: Parameters<(typeof client.tools)['default-encoding']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsDefaultEncodingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['default-encoding'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsDefaultEncoding<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['default-encoding']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['default-encoding']['put']>[0]
            options?: Parameters<(typeof client.tools)['default-encoding']['put']>[1]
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
  const mutationDefaults = getPutToolsDefaultEncodingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsDicomConformanceQueryKey() {
  return ['tools', '/tools/dicom-conformance'] as const
}

export function getToolsDicomConformanceQueryOptions(
  options?: Parameters<(typeof client.tools)['dicom-conformance']['get']>[0],
) {
  return {
    queryKey: getToolsDicomConformanceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['dicom-conformance'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsDicomConformance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsDicomConformanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['dicom-conformance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsDicomConformanceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['dicom-conformance'].get({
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

export function getPostToolsDicomEchoMutationKey() {
  return ['tools', '/tools/dicom-echo', 'POST'] as const
}

export function getPostToolsDicomEchoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['dicom-echo']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['dicom-echo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['dicom-echo']['post']>[0]
      options?: Parameters<(typeof client.tools)['dicom-echo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsDicomEchoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['dicom-echo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsDicomEcho<
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['dicom-echo']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['dicom-echo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['dicom-echo']['post']>[0]
            options?: Parameters<(typeof client.tools)['dicom-echo']['post']>[1]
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
  const mutationDefaults = getPostToolsDicomEchoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsExecuteScriptMutationKey() {
  return ['tools', '/tools/execute-script', 'POST'] as const
}

export function getPostToolsExecuteScriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['execute-script']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['execute-script']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['execute-script']['post']>[0]
      options?: Parameters<(typeof client.tools)['execute-script']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsExecuteScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['execute-script'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsExecuteScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['execute-script']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['execute-script']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['execute-script']['post']>[0]
            options?: Parameters<(typeof client.tools)['execute-script']['post']>[1]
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
  const mutationDefaults = getPostToolsExecuteScriptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsFindMutationKey() {
  return ['tools', '/tools/find', 'POST'] as const
}

export function getPostToolsFindMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.find.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tools.find.post>[0]
      options?: Parameters<typeof client.tools.find.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsFind<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.find.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.find.post>[0]
            options?: Parameters<typeof client.tools.find.post>[1]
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
  const mutationDefaults = getPostToolsFindMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsGenerateUidQueryKey(
  options: Parameters<(typeof client.tools)['generate-uid']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/generate-uid', keyArgs] as const
}

export function getToolsGenerateUidQueryOptions(
  options: Parameters<(typeof client.tools)['generate-uid']['get']>[0],
) {
  return {
    queryKey: getToolsGenerateUidQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['generate-uid'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsGenerateUid<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsGenerateUidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.tools)['generate-uid']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsGenerateUidQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['generate-uid'].get({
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

export function getPostToolsInvalidateTagsMutationKey() {
  return ['tools', '/tools/invalidate-tags', 'POST'] as const
}

export function getPostToolsInvalidateTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['invalidate-tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['invalidate-tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.tools)['invalidate-tags']['post']>[0]
      options?: Parameters<(typeof client.tools)['invalidate-tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsInvalidateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['invalidate-tags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsInvalidateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['invalidate-tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['invalidate-tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.tools)['invalidate-tags']['post']>[0]
            options?: Parameters<(typeof client.tools)['invalidate-tags']['post']>[1]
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
  const mutationDefaults = getPostToolsInvalidateTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelQueryKey() {
  return ['tools', '/tools/log-level'] as const
}

export function getToolsLogLevelQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevel<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level'].get({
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

export function getPutToolsLogLevelMutationKey() {
  return ['tools', '/tools/log-level', 'PUT'] as const
}

export function getPutToolsLogLevelMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['log-level']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevel<
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['log-level']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelDicomQueryKey() {
  return ['tools', '/tools/log-level-dicom'] as const
}

export function getToolsLogLevelDicomQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-dicom']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelDicomQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-dicom'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelDicom<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelDicomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-dicom']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelDicomQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-dicom'].get({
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

export function getPutToolsLogLevelDicomMutationKey() {
  return ['tools', '/tools/log-level-dicom', 'PUT'] as const
}

export function getPutToolsLogLevelDicomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-dicom']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-dicom']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelDicomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-dicom'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelDicom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-dicom']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-dicom']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelDicomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelGenericQueryKey() {
  return ['tools', '/tools/log-level-generic'] as const
}

export function getToolsLogLevelGenericQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-generic']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelGenericQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-generic'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelGeneric<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelGenericQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-generic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelGenericQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-generic'].get({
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

export function getPutToolsLogLevelGenericMutationKey() {
  return ['tools', '/tools/log-level-generic', 'PUT'] as const
}

export function getPutToolsLogLevelGenericMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-generic']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-generic']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-generic']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelGenericMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-generic'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelGeneric<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-generic']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-generic']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-generic']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelGenericMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelHttpQueryKey() {
  return ['tools', '/tools/log-level-http'] as const
}

export function getToolsLogLevelHttpQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-http']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelHttpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-http'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelHttp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelHttpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-http']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelHttpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-http'].get({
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

export function getPutToolsLogLevelHttpMutationKey() {
  return ['tools', '/tools/log-level-http', 'PUT'] as const
}

export function getPutToolsLogLevelHttpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-http']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-http']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-http']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelHttpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-http'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelHttp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-http']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-http']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-http']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelHttpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelJobsQueryKey() {
  return ['tools', '/tools/log-level-jobs'] as const
}

export function getToolsLogLevelJobsQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-jobs']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-jobs'].get({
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

export function getPutToolsLogLevelJobsMutationKey() {
  return ['tools', '/tools/log-level-jobs', 'PUT'] as const
}

export function getPutToolsLogLevelJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-jobs']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-jobs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-jobs'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-jobs']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-jobs']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelLuaQueryKey() {
  return ['tools', '/tools/log-level-lua'] as const
}

export function getToolsLogLevelLuaQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-lua']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelLuaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-lua'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelLua<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelLuaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-lua']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelLuaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-lua'].get({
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

export function getPutToolsLogLevelLuaMutationKey() {
  return ['tools', '/tools/log-level-lua', 'PUT'] as const
}

export function getPutToolsLogLevelLuaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-lua']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-lua']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-lua']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelLuaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-lua'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelLua<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-lua']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-lua']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-lua']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelLuaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelPluginsQueryKey() {
  return ['tools', '/tools/log-level-plugins'] as const
}

export function getToolsLogLevelPluginsQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-plugins']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelPluginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-plugins'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelPlugins<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-plugins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelPluginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-plugins'].get({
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

export function getPutToolsLogLevelPluginsMutationKey() {
  return ['tools', '/tools/log-level-plugins', 'PUT'] as const
}

export function getPutToolsLogLevelPluginsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-plugins']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-plugins']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelPluginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-plugins'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelPlugins<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-plugins']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-plugins']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelPluginsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsLogLevelSqliteQueryKey() {
  return ['tools', '/tools/log-level-sqlite'] as const
}

export function getToolsLogLevelSqliteQueryOptions(
  options?: Parameters<(typeof client.tools)['log-level-sqlite']['get']>[0],
) {
  return {
    queryKey: getToolsLogLevelSqliteQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['log-level-sqlite'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsLogLevelSqlite<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsLogLevelSqliteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-sqlite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsLogLevelSqliteQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['log-level-sqlite'].get({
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

export function getPutToolsLogLevelSqliteMutationKey() {
  return ['tools', '/tools/log-level-sqlite', 'PUT'] as const
}

export function getPutToolsLogLevelSqliteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['log-level-sqlite']['put']>[0]
      options?: Parameters<(typeof client.tools)['log-level-sqlite']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsLogLevelSqliteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['log-level-sqlite'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsLogLevelSqlite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['log-level-sqlite']['put']>[0]
            options?: Parameters<(typeof client.tools)['log-level-sqlite']['put']>[1]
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
  const mutationDefaults = getPutToolsLogLevelSqliteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsLookupMutationKey() {
  return ['tools', '/tools/lookup', 'POST'] as const
}

export function getPostToolsLookupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.lookup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.lookup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tools.lookup.post>[0]
      options?: Parameters<typeof client.tools.lookup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsLookupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.lookup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsLookup<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.lookup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.lookup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.lookup.post>[0]
            options?: Parameters<typeof client.tools.lookup.post>[1]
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
  const mutationDefaults = getPostToolsLookupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsMetricsQueryKey() {
  return ['tools', '/tools/metrics'] as const
}

export function getToolsMetricsQueryOptions(
  options?: Parameters<typeof client.tools.metrics.get>[0],
) {
  return {
    queryKey: getToolsMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getToolsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools.metrics.get({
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

export function getPutToolsMetricsMutationKey() {
  return ['tools', '/tools/metrics', 'PUT'] as const
}

export function getPutToolsMetricsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.metrics.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.metrics.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tools.metrics.put>[0]
      options?: Parameters<typeof client.tools.metrics.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.metrics.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.metrics.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.metrics.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.metrics.put>[0]
            options?: Parameters<typeof client.tools.metrics.put>[1]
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
  const mutationDefaults = getPutToolsMetricsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsMetricsPrometheusQueryKey() {
  return ['tools', '/tools/metrics-prometheus'] as const
}

export function getToolsMetricsPrometheusQueryOptions(
  options?: Parameters<(typeof client.tools)['metrics-prometheus']['get']>[0],
) {
  return {
    queryKey: getToolsMetricsPrometheusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['metrics-prometheus'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsMetricsPrometheus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsMetricsPrometheusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['metrics-prometheus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsMetricsPrometheusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['metrics-prometheus'].get({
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

export function getToolsNowQueryKey() {
  return ['tools', '/tools/now'] as const
}

export function getToolsNowQueryOptions(options?: Parameters<typeof client.tools.now.get>[0]) {
  return {
    queryKey: getToolsNowQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools.now.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsNow<
  TData = Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.now.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
          ReturnType<typeof getToolsNowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.now.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsNowQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools.now.get({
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

export function getToolsNowLocalQueryKey() {
  return ['tools', '/tools/now-local'] as const
}

export function getToolsNowLocalQueryOptions(
  options?: Parameters<(typeof client.tools)['now-local']['get']>[0],
) {
  return {
    queryKey: getToolsNowLocalQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['now-local'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsNowLocal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsNowLocalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['now-local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsNowLocalQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['now-local'].get({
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

export function getPostToolsReconstructMutationKey() {
  return ['tools', '/tools/reconstruct', 'POST'] as const
}

export function getPostToolsReconstructMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.reconstruct.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.reconstruct.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tools.reconstruct.post>[0]
      options?: Parameters<typeof client.tools.reconstruct.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsReconstructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsReconstruct<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.reconstruct.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tools.reconstruct.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tools.reconstruct.post>[0]
            options?: Parameters<typeof client.tools.reconstruct.post>[1]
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
  const mutationDefaults = getPostToolsReconstructMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsResetMutationKey() {
  return ['tools', '/tools/reset', 'POST'] as const
}

export function getPostToolsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.reset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tools.reset.post>[0]
      options?: Parameters<typeof client.tools.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.reset.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tools.reset.post>[0]
            options?: Parameters<typeof client.tools.reset.post>[1]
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
  const mutationDefaults = getPostToolsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostToolsShutdownMutationKey() {
  return ['tools', '/tools/shutdown', 'POST'] as const
}

export function getPostToolsShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tools.shutdown.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tools.shutdown.post>[0]
      options?: Parameters<typeof client.tools.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolsShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolsShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.shutdown.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tools.shutdown.post>[0]
            options?: Parameters<typeof client.tools.shutdown.post>[1]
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
  const mutationDefaults = getPostToolsShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolsUnknownSopClassAcceptedQueryKey() {
  return ['tools', '/tools/unknown-sop-class-accepted'] as const
}

export function getToolsUnknownSopClassAcceptedQueryOptions(
  options?: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['get']>[0],
) {
  return {
    queryKey: getToolsUnknownSopClassAcceptedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tools['unknown-sop-class-accepted'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useToolsUnknownSopClassAccepted<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolsUnknownSopClassAcceptedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getToolsUnknownSopClassAcceptedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tools['unknown-sop-class-accepted'].get({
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

export function getPutToolsUnknownSopClassAcceptedMutationKey() {
  return ['tools', '/tools/unknown-sop-class-accepted', 'PUT'] as const
}

export function getPutToolsUnknownSopClassAcceptedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['put']>[0]
      options?: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutToolsUnknownSopClassAcceptedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tools['unknown-sop-class-accepted'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutToolsUnknownSopClassAccepted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['put']>[0]
            options?: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['put']>[1]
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
  const mutationDefaults = getPutToolsUnknownSopClassAcceptedMutationOptions<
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
