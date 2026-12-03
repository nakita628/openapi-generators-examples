import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(options?: Parameters<typeof client.changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChangesQueryKey>
  >({
    queryKey: getChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteChanges<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changes.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.changes.delete>[0]
            options?: Parameters<typeof client.changes.delete>[1]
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
    const mutationDefaults = getDeleteChangesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExportsQueryKey(options?: Parameters<typeof client.exports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports', keyArgs] as const
}

export function getExportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(options?: Parameters<typeof client.exports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsQueryKey>
  >({
    queryKey: getExportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExports<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteExports<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.exports.delete>[0]
            options?: Parameters<typeof client.exports.delete>[1]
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
    const mutationDefaults = getDeleteExportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesQueryKey(options?: Parameters<typeof client.instances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances', keyArgs] as const
}

export function getInstancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(options?: Parameters<typeof client.instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesQueryKey>
  >({
    queryKey: getInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstances<
  TData = Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.instances.post>[0]
            options?: Parameters<typeof client.instances.post>[1]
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
    const mutationDefaults = getPostInstancesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}', params, keyArgs] as const
}

export function getInstancesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdQueryKey>
  >({
    queryKey: getInstancesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdAnonymizeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/attachments', params, keyArgs] as const
}

export function getInstancesIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return ['instances', '/instances/{id}/attachments/{name}', params, params2] as const
}

export function getInstancesIdAttachmentsNameQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsName<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdAttachmentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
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
      const { data, error } = await client.instances(params).attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInstancesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInstancesIdAttachmentsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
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
        .instances(params)
        .attachments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancesIdAttachmentsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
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
        .instances(params)
        .attachments(params2)
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdAttachmentsNameCompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameCompressedDataQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/compressed-data',
    params,
    params2,
  ] as const
}

export function getInstancesIdAttachmentsNameCompressedDataQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameCompressedDataQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameCompressedDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameCompressedData<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameCompressedDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameCompressedDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameCompressedMd5QueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/compressed-md5',
    params,
    params2,
  ] as const
}

export function getInstancesIdAttachmentsNameCompressedMd5QueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameCompressedMd5QueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameCompressedMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameCompressedMd5<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameCompressedMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameCompressedMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameCompressedSizeQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return [
    'instances',
    '/instances/{id}/attachments/{name}/compressed-size',
    params,
    params2,
  ] as const
}

export function getInstancesIdAttachmentsNameCompressedSizeQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameCompressedSizeQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameCompressedSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameCompressedSize<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameCompressedSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameCompressedSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameDataQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return ['instances', '/instances/{id}/attachments/{name}/data', params, params2] as const
}

export function getInstancesIdAttachmentsNameDataQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameDataQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameData<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameInfoQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return ['instances', '/instances/{id}/attachments/{name}/info', params, params2] as const
}

export function getInstancesIdAttachmentsNameInfoQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameInfoQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameInfoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameInfo<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameIsCompressedQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return ['instances', '/instances/{id}/attachments/{name}/is-compressed', params, params2] as const
}

export function getInstancesIdAttachmentsNameIsCompressedQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameIsCompressedQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameIsCompressedQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameIsCompressed<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameIsCompressedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameIsCompressedQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameMd5QueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return ['instances', '/instances/{id}/attachments/{name}/md5', params, params2] as const
}

export function getInstancesIdAttachmentsNameMd5QueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameMd5QueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameMd5<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdAttachmentsNameSizeQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
) {
  return ['instances', '/instances/{id}/attachments/{name}/size', params, params2] as const
}

export function getInstancesIdAttachmentsNameSizeQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdAttachmentsNameSizeQueryKey>
  >({
    queryKey: getInstancesIdAttachmentsNameSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .attachments(params2)
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdAttachmentsNameSize<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdAttachmentsNameSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdAttachmentsNameSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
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
        .instances(params)
        .attachments(params2)
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdAttachmentsNameUncompress<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdAttachmentsNameUncompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['attachments']>[0],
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
        .instances(params)
        .attachments(params2)
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdAttachmentsNameVerifyMd5<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdAttachmentsNameVerifyMd5MutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdContentQueryKey(
  params: Parameters<typeof client.instances>[0],
  options: Parameters<ReturnType<typeof client.instances>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/content', params, keyArgs] as const
}

export function getInstancesIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options: Parameters<ReturnType<typeof client.instances>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdContentQueryKey>
  >({
    queryKey: getInstancesIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .content.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.instances>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInstancesIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdExportMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdFileQueryKey(params: Parameters<typeof client.instances>[0]) {
  return ['instances', '/instances/{id}/file', params] as const
}

export function getInstancesIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFileQueryKey>
  >({
    queryKey: getInstancesIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdFileQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdFramesQueryKey(params: Parameters<typeof client.instances>[0]) {
  return ['instances', '/instances/{id}/frames', params] as const
}

export function getInstancesIdFramesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['frames']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesQueryKey>
  >({
    queryKey: getInstancesIdFramesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFrames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['frames']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFramesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['frames']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdFramesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdFramesFrameQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
) {
  return ['instances', '/instances/{id}/frames/{frame}', params, params2] as const
}

export function getInstancesIdFramesFrameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameQueryKey>
  >({
    queryKey: getInstancesIdFramesFrameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrame<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFramesFrameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameImageInt16QueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/image-int16',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameImageInt16QueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameImageInt16QueryKey>
  >({
    queryKey: getInstancesIdFramesFrameImageInt16QueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        ['image-int16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameImageInt16<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdFramesFrameImageInt16QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['image-int16']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameImageInt16QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameImageUint16QueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/image-uint16',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameImageUint16QueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameImageUint16QueryKey>
  >({
    queryKey: getInstancesIdFramesFrameImageUint16QueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        ['image-uint16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameImageUint16<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdFramesFrameImageUint16QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint16']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameImageUint16QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameImageUint8QueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{id}/frames/{frame}/image-uint8',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInstancesIdFramesFrameImageUint8QueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameImageUint8QueryKey>
  >({
    queryKey: getInstancesIdFramesFrameImageUint8QueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        ['image-uint8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameImageUint8<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdFramesFrameImageUint8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['image-uint8']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameImageUint8QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameMatlabQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
) {
  return ['instances', '/instances/{id}/frames/{frame}/matlab', params, params2] as const
}

export function getInstancesIdFramesFrameMatlabQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameMatlabQueryKey>
  >({
    queryKey: getInstancesIdFramesFrameMatlabQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        .matlab.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameMatlab<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFramesFrameMatlabQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['matlab']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameMatlabQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameNumpyQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/frames/{frame}/numpy', params, params2, keyArgs] as const
}

export function getInstancesIdFramesFrameNumpyQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameNumpyQueryKey>
  >({
    queryKey: getInstancesIdFramesFrameNumpyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        .numpy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameNumpy<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFramesFrameNumpyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['numpy']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameNumpyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFramePreviewQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/frames/{frame}/preview', params, params2, keyArgs] as const
}

export function getInstancesIdFramesFramePreviewQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFramePreviewQueryKey>
  >({
    queryKey: getInstancesIdFramesFramePreviewQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFramePreview<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdFramesFramePreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['preview']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFramePreviewQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameRawQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
) {
  return ['instances', '/instances/{id}/frames/{frame}/raw', params, params2] as const
}

export function getInstancesIdFramesFrameRawQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameRawQueryKey>
  >({
    queryKey: getInstancesIdFramesFrameRawQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        .raw.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameRaw<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFramesFrameRawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['frames']>['raw']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameRawQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameRawGzQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
) {
  return ['instances', '/instances/{id}/frames/{frame}/raw.gz', params, params2] as const
}

export function getInstancesIdFramesFrameRawGzQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameRawGzQueryKey>
  >({
    queryKey: getInstancesIdFramesFrameRawGzQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        ['raw.gz'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameRawGz<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdFramesFrameRawGzQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['raw.gz']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameRawGzQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdFramesFrameRenderedQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/frames/{frame}/rendered', params, params2, keyArgs] as const
}

export function getInstancesIdFramesFrameRenderedQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdFramesFrameRenderedQueryKey>
  >({
    queryKey: getInstancesIdFramesFrameRenderedQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .frames(params2)
        .rendered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdFramesFrameRendered<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['frames']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getInstancesIdFramesFrameRenderedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['frames']>['rendered']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdFramesFrameRenderedQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdHeaderQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['header']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/header', params, keyArgs] as const
}

export function getInstancesIdHeaderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['header']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdHeaderQueryKey>
  >({
    queryKey: getInstancesIdHeaderQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .header.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdHeader<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['header']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdHeaderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['header']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdHeaderQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdImageInt16QueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['image-int16']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/image-int16', params, keyArgs] as const
}

export function getInstancesIdImageInt16QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['image-int16']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdImageInt16QueryKey>
  >({
    queryKey: getInstancesIdImageInt16QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        ['image-int16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdImageInt16<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-int16']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdImageInt16QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['image-int16']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdImageInt16QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdImageUint16QueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['image-uint16']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/image-uint16', params, keyArgs] as const
}

export function getInstancesIdImageUint16QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['image-uint16']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdImageUint16QueryKey>
  >({
    queryKey: getInstancesIdImageUint16QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        ['image-uint16'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdImageUint16<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint16']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdImageUint16QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['image-uint16']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdImageUint16QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdImageUint8QueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['image-uint8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/image-uint8', params, keyArgs] as const
}

export function getInstancesIdImageUint8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['image-uint8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdImageUint8QueryKey>
  >({
    queryKey: getInstancesIdImageUint8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        ['image-uint8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdImageUint8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['image-uint8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdImageUint8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['image-uint8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdImageUint8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdMatlabQueryKey(params: Parameters<typeof client.instances>[0]) {
  return ['instances', '/instances/{id}/matlab', params] as const
}

export function getInstancesIdMatlabQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['matlab']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdMatlabQueryKey>
  >({
    queryKey: getInstancesIdMatlabQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .matlab.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdMatlab<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['matlab']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdMatlabQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['matlab']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdMatlabQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdMetadataQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/metadata', params, keyArgs] as const
}

export function getInstancesIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdMetadataQueryKey>
  >({
    queryKey: getInstancesIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdMetadataNameQueryKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['metadata']>[0],
) {
  return ['instances', '/instances/{id}/metadata/{name}', params, params2] as const
}

export function getInstancesIdMetadataNameQueryOptions<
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['metadata']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdMetadataNameQueryKey>
  >({
    queryKey: getInstancesIdMetadataNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdMetadataName<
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
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdMetadataNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['metadata']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdMetadataNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['metadata']>[0],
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
      const { data, error } = await client.instances(params).metadata(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInstancesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInstancesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['metadata']>[0],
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
      const { data, error } = await client.instances(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteInstancesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  params2: () => Parameters<ReturnType<typeof client.instances>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInstancesIdMetadataNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdModifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdModuleQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/module', params, keyArgs] as const
}

export function getInstancesIdModuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['module']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdModuleQueryKey>
  >({
    queryKey: getInstancesIdModuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdModuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['module']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdModuleQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdNumpyQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['numpy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/numpy', params, keyArgs] as const
}

export function getInstancesIdNumpyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['numpy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdNumpyQueryKey>
  >({
    queryKey: getInstancesIdNumpyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .numpy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdNumpy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['numpy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdNumpyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['numpy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdNumpyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdPatientQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/patient', params, keyArgs] as const
}

export function getInstancesIdPatientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['patient']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdPatientQueryKey>
  >({
    queryKey: getInstancesIdPatientQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .patient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdPatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdPatientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['patient']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdPatientQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdPdfQueryKey(params: Parameters<typeof client.instances>[0]) {
  return ['instances', '/instances/{id}/pdf', params] as const
}

export function getInstancesIdPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdPdfQueryKey>
  >({
    queryKey: getInstancesIdPdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdPdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['pdf']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdPdfQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdPreviewQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/preview', params, keyArgs] as const
}

export function getInstancesIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdPreviewQueryKey>
  >({
    queryKey: getInstancesIdPreviewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdPreviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.instances>[0]) {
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
      const { data, error } = await client.instances(params).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInstancesIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInstancesIdReconstructMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInstancesIdRenderedQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['rendered']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/rendered', params, keyArgs] as const
}

export function getInstancesIdRenderedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['rendered']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdRenderedQueryKey>
  >({
    queryKey: getInstancesIdRenderedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .rendered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdRendered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['rendered']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdRenderedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['rendered']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdRenderedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdSeriesQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/series', params, keyArgs] as const
}

export function getInstancesIdSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdSeriesQueryKey>
  >({
    queryKey: getInstancesIdSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['series']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdSeriesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdSimplifiedTagsQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['simplified-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/simplified-tags', params, keyArgs] as const
}

export function getInstancesIdSimplifiedTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['simplified-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdSimplifiedTagsQueryKey>
  >({
    queryKey: getInstancesIdSimplifiedTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        ['simplified-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdSimplifiedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['simplified-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdSimplifiedTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['simplified-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdSimplifiedTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdStatisticsQueryKey(params: Parameters<typeof client.instances>[0]) {
  return ['instances', '/instances/{id}/statistics', params] as const
}

export function getInstancesIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdStatisticsQueryKey>
  >({
    queryKey: getInstancesIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstancesIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstancesIdStudyQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/study', params, keyArgs] as const
}

export function getInstancesIdStudyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['study']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdStudyQueryKey>
  >({
    queryKey: getInstancesIdStudyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['study']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdStudyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['study']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdStudyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInstancesIdTagsQueryKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{id}/tags', params, keyArgs] as const
}

export function getInstancesIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstancesIdTagsQueryKey>
  >({
    queryKey: getInstancesIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instances(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstancesIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instances>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstancesIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instances>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstancesIdTagsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsQueryKey>
  >({
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getJobsIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{id}', params] as const
}

export function getJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsIdQueryKey>
  >({
    queryKey: getJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.jobs>[0]) {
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
      const { data, error } = await client.jobs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostJobsIdCancelMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.jobs>[0]) {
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
      const { data, error } = await client.jobs(params).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostJobsIdPauseMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.jobs>[0]) {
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
      const { data, error } = await client.jobs(params).resubmit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsIdResubmit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['resubmit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostJobsIdResubmitMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.jobs>[0]) {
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
      const { data, error } = await client.jobs(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostJobsIdResumeMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsIdKeyQueryKey(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>>[0],
) {
  return ['jobs', '/jobs/{id}/{key}', params, params2] as const
}

export function getJobsIdKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.jobs>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsIdKeyQueryKey>
  >({
    queryKey: getJobsIdKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsIdKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jobs>[0],
  params2: () => Parameters<ReturnType<typeof client.jobs>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsIdKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJobsIdKeyQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getModalitiesQueryKey(options?: Parameters<typeof client.modalities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['modalities', '/modalities', keyArgs] as const
}

export function getModalitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modalities.get>>['error'], null>,
>(options?: Parameters<typeof client.modalities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModalitiesQueryKey>
  >({
    queryKey: getModalitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.modalities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createModalities<
  TData = Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modalities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.modalities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getModalitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modalities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModalitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getModalitiesIdQueryKey(params: Parameters<typeof client.modalities>[0]) {
  return ['modalities', '/modalities/{id}', params] as const
}

export function getModalitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.modalities>[0],
  options?: Parameters<ReturnType<typeof client.modalities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModalitiesIdQueryKey>
  >({
    queryKey: getModalitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .modalities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModalitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModalitiesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.modalities>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModalitiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutModalitiesIdMutationKey() {
  return ['modalities', '/modalities/{id}', 'PUT'] as const
}

export function getPutModalitiesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutModalitiesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.modalities>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutModalitiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteModalitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteModalitiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getModalitiesIdConfigurationQueryKey(
  params: Parameters<typeof client.modalities>[0],
) {
  return ['modalities', '/modalities/{id}/configuration', params] as const
}

export function getModalitiesIdConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.modalities>[0],
  options?: Parameters<ReturnType<typeof client.modalities>['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModalitiesIdConfigurationQueryKey>
  >({
    queryKey: getModalitiesIdConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .modalities(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModalitiesIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.modalities>['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModalitiesIdConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.modalities>['configuration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModalitiesIdConfigurationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).echo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdEcho<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['echo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdEchoMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdFind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdFindMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params)['find-instance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdFindInstance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-instance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdFindInstanceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params)['find-patient'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdFindPatient<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-patient']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdFindPatientMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params)['find-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdFindSeries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdFindSeriesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params)['find-study'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdFindStudy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-study']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdFindStudyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params)['find-worklist'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdFindWorklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['find-worklist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdFindWorklistMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdMove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdMoveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdQueryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
        .modalities(params)
        ['storage-commitment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdStorageCommitment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.modalities>['storage-commitment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdStorageCommitmentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params).store.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdStoreMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.modalities>[0]) {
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
      const { data, error } = await client.modalities(params)['store-straight'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModalitiesIdStoreStraight<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.modalities>['store-straight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.modalities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModalitiesIdStoreStraightMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsQueryKey(options?: Parameters<typeof client.patients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients', keyArgs] as const
}

export function getPatientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.patients.get>>['error'], null>,
>(options?: Parameters<typeof client.patients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsQueryKey>
  >({
    queryKey: getPatientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.patients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPatients<
  TData = Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.patients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.patients.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.patients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatientsIdQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}', params, keyArgs] as const
}

export function getPatientsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdQueryKey>
  >({
    queryKey: getPatientsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePatientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdAnonymizeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdArchiveQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['archive']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/archive', params, keyArgs] as const
}

export function getPatientsIdArchiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['archive']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdArchiveQueryKey>
  >({
    queryKey: getPatientsIdArchiveQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdArchiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['archive']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsIdArchiveQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdArchiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/attachments', params, keyArgs] as const
}

export function getPatientsIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}', params, params2] as const
}

export function getPatientsIdAttachmentsNameQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsName<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdAttachmentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.patients>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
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
      const { data, error } = await client.patients(params).attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPatientsIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPatientsIdAttachmentsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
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
        .patients(params)
        .attachments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePatientsIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePatientsIdAttachmentsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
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
        .patients(params)
        .attachments(params2)
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdAttachmentsNameCompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameCompressedDataQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/compressed-data', params, params2] as const
}

export function getPatientsIdAttachmentsNameCompressedDataQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameCompressedDataQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameCompressedDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameCompressedData<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameCompressedDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameCompressedDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameCompressedMd5QueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/compressed-md5', params, params2] as const
}

export function getPatientsIdAttachmentsNameCompressedMd5QueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameCompressedMd5QueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameCompressedMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameCompressedMd5<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameCompressedMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameCompressedMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameCompressedSizeQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/compressed-size', params, params2] as const
}

export function getPatientsIdAttachmentsNameCompressedSizeQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameCompressedSizeQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameCompressedSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameCompressedSize<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameCompressedSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameCompressedSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameDataQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/data', params, params2] as const
}

export function getPatientsIdAttachmentsNameDataQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameDataQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameData<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameInfoQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/info', params, params2] as const
}

export function getPatientsIdAttachmentsNameInfoQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameInfoQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameInfoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameInfo<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameIsCompressedQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/is-compressed', params, params2] as const
}

export function getPatientsIdAttachmentsNameIsCompressedQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameIsCompressedQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameIsCompressedQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameIsCompressed<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameIsCompressedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameIsCompressedQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameMd5QueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/md5', params, params2] as const
}

export function getPatientsIdAttachmentsNameMd5QueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameMd5QueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameMd5<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdAttachmentsNameSizeQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
) {
  return ['patients', '/patients/{id}/attachments/{name}/size', params, params2] as const
}

export function getPatientsIdAttachmentsNameSizeQueryOptions<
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdAttachmentsNameSizeQueryKey>
  >({
    queryKey: getPatientsIdAttachmentsNameSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .attachments(params2)
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdAttachmentsNameSize<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientsIdAttachmentsNameSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.patients>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdAttachmentsNameSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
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
        .patients(params)
        .attachments(params2)
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdAttachmentsNameUncompress<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdAttachmentsNameUncompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['attachments']>[0],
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
        .patients(params)
        .attachments(params2)
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdAttachmentsNameVerifyMd5<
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
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdAttachmentsNameVerifyMd5MutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdInstancesQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/instances', params, keyArgs] as const
}

export function getPatientsIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdInstancesQueryKey>
  >({
    queryKey: getPatientsIdInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdInstancesTagsQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['instances-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/instances-tags', params, keyArgs] as const
}

export function getPatientsIdInstancesTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['instances-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdInstancesTagsQueryKey>
  >({
    queryKey: getPatientsIdInstancesTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        ['instances-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdInstancesTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdInstancesTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['instances-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdInstancesTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdMediaQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/media', params, keyArgs] as const
}

export function getPatientsIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdMediaQueryKey>
  >({
    queryKey: getPatientsIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsIdMediaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdMediaMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdMetadataQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/metadata', params, keyArgs] as const
}

export function getPatientsIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdMetadataQueryKey>
  >({
    queryKey: getPatientsIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdMetadataNameQueryKey(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['metadata']>[0],
) {
  return ['patients', '/patients/{id}/metadata/{name}', params, params2] as const
}

export function getPatientsIdMetadataNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['metadata']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdMetadataNameQueryKey>
  >({
    queryKey: getPatientsIdMetadataNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdMetadataNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.patients>['metadata']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdMetadataNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['metadata']>[0],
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
      const { data, error } = await client.patients(params).metadata(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPatientsIdMetadataName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPatientsIdMetadataNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patients>[0],
  params2: Parameters<ReturnType<typeof client.patients>['metadata']>[0],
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
      const { data, error } = await client.patients(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePatientsIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.patients>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  params2: () => Parameters<ReturnType<typeof client.patients>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePatientsIdMetadataNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdModifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdModuleQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/module', params, keyArgs] as const
}

export function getPatientsIdModuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['module']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdModuleQueryKey>
  >({
    queryKey: getPatientsIdModuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdModuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['module']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsIdModuleQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatientsIdProtectedQueryKey(params: Parameters<typeof client.patients>[0]) {
  return ['patients', '/patients/{id}/protected', params] as const
}

export function getPatientsIdProtectedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['protected']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdProtectedQueryKey>
  >({
    queryKey: getPatientsIdProtectedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .protected.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdProtected<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdProtectedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['protected']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdProtectedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).protected.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPatientsIdProtected<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['protected']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPatientsIdProtectedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.patients>[0]) {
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
      const { data, error } = await client.patients(params).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientsIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientsIdReconstructMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientsIdSeriesQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/series', params, keyArgs] as const
}

export function getPatientsIdSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdSeriesQueryKey>
  >({
    queryKey: getPatientsIdSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['series']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsIdSeriesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatientsIdSharedTagsQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['shared-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/shared-tags', params, keyArgs] as const
}

export function getPatientsIdSharedTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['shared-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdSharedTagsQueryKey>
  >({
    queryKey: getPatientsIdSharedTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        ['shared-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdSharedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdSharedTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['shared-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdSharedTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdStatisticsQueryKey(params: Parameters<typeof client.patients>[0]) {
  return ['patients', '/patients/{id}/statistics', params] as const
}

export function getPatientsIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdStatisticsQueryKey>
  >({
    queryKey: getPatientsIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientsIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientsIdStudiesQueryKey(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['studies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['patients', '/patients/{id}/studies', params, keyArgs] as const
}

export function getPatientsIdStudiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patients>[0],
  options?: Parameters<ReturnType<typeof client.patients>['studies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientsIdStudiesQueryKey>
  >({
    queryKey: getPatientsIdStudiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patients(params)
        .studies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientsIdStudies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patients>['studies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientsIdStudiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patients>['studies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientsIdStudiesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeersQueryKey(options?: Parameters<typeof client.peers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['peers', '/peers', keyArgs] as const
}

export function getPeersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.get>>['error'], null>,
>(options?: Parameters<typeof client.peers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeersQueryKey>
  >({
    queryKey: getPeersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.peers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeers<
  TData = Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.peers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPeersIdQueryKey(params: Parameters<typeof client.peers>[0]) {
  return ['peers', '/peers/{id}', params] as const
}

export function getPeersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.peers>[0],
  options?: Parameters<ReturnType<typeof client.peers>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeersIdQueryKey>
  >({
    queryKey: getPeersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .peers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.peers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPeersIdMutationKey() {
  return ['peers', '/peers/{id}', 'PUT'] as const
}

export function getPutPeersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.peers>[0]) {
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
      const { data, error } = await client.peers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPeersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPeersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePeersIdMutationKey() {
  return ['peers', '/peers/{id}', 'DELETE'] as const
}

export function getDeletePeersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.peers>[0]) {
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
      const { data, error } = await client.peers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePeersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.peers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePeersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeersIdConfigurationQueryKey(params: Parameters<typeof client.peers>[0]) {
  return ['peers', '/peers/{id}/configuration', params] as const
}

export function getPeersIdConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.peers>[0],
  options?: Parameters<ReturnType<typeof client.peers>['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeersIdConfigurationQueryKey>
  >({
    queryKey: getPeersIdConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .peers(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeersIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeersIdConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.peers>['configuration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeersIdConfigurationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.peers>[0]) {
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
      const { data, error } = await client.peers(params).store.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeersIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPeersIdStoreMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.peers>[0]) {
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
      const { data, error } = await client.peers(params)['store-straight'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeersIdStoreStraight<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['store-straight']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPeersIdStoreStraightMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeersIdSystemQueryKey(params: Parameters<typeof client.peers>[0]) {
  return ['peers', '/peers/{id}/system', params] as const
}

export function getPeersIdSystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.peers>[0],
  options?: Parameters<ReturnType<typeof client.peers>['system']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeersIdSystemQueryKey>
  >({
    queryKey: getPeersIdSystemQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .peers(params)
        .system.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeersIdSystem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.peers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.peers>['system']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeersIdSystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.peers>['system']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeersIdSystemQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPluginsQueryKey() {
  return ['plugins', '/plugins'] as const
}

export function getPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsQueryKey>
  >({
    queryKey: getPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPluginsExplorerJsQueryKey() {
  return ['plugins', '/plugins/explorer.js'] as const
}

export function getPluginsExplorerJsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.plugins)['explorer.js']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsExplorerJsQueryKey>
  >({
    queryKey: getPluginsExplorerJsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins['explorer.js'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsExplorerJs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.plugins)['explorer.js']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsExplorerJsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.plugins)['explorer.js']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsExplorerJsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPluginsIdQueryKey(params: Parameters<typeof client.plugins>[0]) {
  return ['plugins', '/plugins/{id}', params] as const
}

export function getPluginsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsIdQueryKey>
  >({
    queryKey: getPluginsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plugins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getQueriesQueryKey() {
  return ['queries', '/queries'] as const
}

export function getQueriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(options?: Parameters<typeof client.queries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesQueryKey>
  >({
    queryKey: getQueriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.queries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQueriesIdQueryKey(params: Parameters<typeof client.queries>[0]) {
  return ['queries', '/queries/{id}', params] as const
}

export function getQueriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdQueryKey>
  >({
    queryKey: getQueriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteQueriesIdMutationKey() {
  return ['queries', '/queries/{id}', 'DELETE'] as const
}

export function getDeleteQueriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.queries>[0]) {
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
      const { data, error } = await client.queries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteQueriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteQueriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueriesIdAnswersQueryKey(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries/{id}/answers', params, keyArgs] as const
}

export function getQueriesIdAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdAnswersQueryKey>
  >({
    queryKey: getQueriesIdAnswersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .answers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesIdAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueriesIdAnswersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getQueriesIdAnswersIndexQueryKey(
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
) {
  return ['queries', '/queries/{id}/answers/{index}', params, params2] as const
}

export function getQueriesIdAnswersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdAnswersIndexQueryKey>
  >({
    queryKey: getQueriesIdAnswersIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .answers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesIdAnswersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queries>[0],
  params2: () => Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdAnswersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queries>['answers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueriesIdAnswersIndexQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getQueriesIdAnswersIndexContentQueryKey(
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries/{id}/answers/{index}/content', params, params2, keyArgs] as const
}

export function getQueriesIdAnswersIndexContentQueryOptions<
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
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdAnswersIndexContentQueryKey>
  >({
    queryKey: getQueriesIdAnswersIndexContentQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .answers(params2)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesIdAnswersIndexContent<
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
  params: () => Parameters<typeof client.queries>[0],
  params2: () => Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdAnswersIndexContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.queries>['answers']>['content']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueriesIdAnswersIndexContentQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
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
        .queries(params)
        .answers(params2)
        ['query-instances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueriesIdAnswersIndexQueryInstances<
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
  params: () => Parameters<typeof client.queries>[0],
  params2: () => Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueriesIdAnswersIndexQueryInstancesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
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
        .queries(params)
        .answers(params2)
        ['query-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueriesIdAnswersIndexQuerySeries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-series']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queries>[0],
  params2: () => Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueriesIdAnswersIndexQuerySeriesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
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
        .queries(params)
        .answers(params2)
        ['query-studies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueriesIdAnswersIndexQueryStudies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['query-studies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queries>[0],
  params2: () => Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueriesIdAnswersIndexQueryStudiesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.queries>[0],
  params2: Parameters<ReturnType<typeof client.queries>['answers']>[0],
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
        .queries(params)
        .answers(params2)
        .retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueriesIdAnswersIndexRetrieve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queries>['answers']>['retrieve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queries>[0],
  params2: () => Parameters<ReturnType<typeof client.queries>['answers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueriesIdAnswersIndexRetrieveMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueriesIdLevelQueryKey(params: Parameters<typeof client.queries>[0]) {
  return ['queries', '/queries/{id}/level', params] as const
}

export function getQueriesIdLevelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['level']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdLevelQueryKey>
  >({
    queryKey: getQueriesIdLevelQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .level.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesIdLevel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['level']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdLevelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['level']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueriesIdLevelQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getQueriesIdModalityQueryKey(params: Parameters<typeof client.queries>[0]) {
  return ['queries', '/queries/{id}/modality', params] as const
}

export function getQueriesIdModalityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['modality']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdModalityQueryKey>
  >({
    queryKey: getQueriesIdModalityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .modality.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesIdModality<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['modality']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdModalityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['modality']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueriesIdModalityQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getQueriesIdQueryQueryKey(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries/{id}/query', params, keyArgs] as const
}

export function getQueriesIdQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queries>[0],
  options?: Parameters<ReturnType<typeof client.queries>['query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesIdQueryQueryKey>
  >({
    queryKey: getQueriesIdQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queries(params)
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueriesIdQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queries>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueriesIdQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queries>['query']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueriesIdQueryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.queries>[0]) {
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
      const { data, error } = await client.queries(params).retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueriesIdRetrieve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queries>['retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueriesIdRetrieveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesQueryKey(options?: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(options?: Parameters<typeof client.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesQueryKey>
  >({
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSeriesIdQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}', params, keyArgs] as const
}

export function getSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdQueryKey>
  >({
    queryKey: getSeriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSeriesIdMutationKey() {
  return ['series', '/series/{id}', 'DELETE'] as const
}

export function getDeleteSeriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.series>[0]) {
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
      const { data, error } = await client.series(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSeriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSeriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.series>[0]) {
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
      const { data, error } = await client.series(params).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdAnonymizeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdArchiveQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['archive']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/archive', params, keyArgs] as const
}

export function getSeriesIdArchiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['archive']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdArchiveQueryKey>
  >({
    queryKey: getSeriesIdArchiveQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdArchiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['archive']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdArchiveQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.series>[0]) {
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
      const { data, error } = await client.series(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdArchiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/attachments', params, keyArgs] as const
}

export function getSeriesIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}', params, params2] as const
}

export function getSeriesIdAttachmentsNameQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsName<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdAttachmentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.series>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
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
      const { data, error } = await client.series(params).attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSeriesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSeriesIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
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
      const { data, error } = await client.series(params).attachments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSeriesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSeriesIdAttachmentsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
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
        .series(params)
        .attachments(params2)
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdAttachmentsNameCompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameCompressedDataQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/compressed-data', params, params2] as const
}

export function getSeriesIdAttachmentsNameCompressedDataQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameCompressedDataQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameCompressedDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameCompressedData<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSeriesIdAttachmentsNameCompressedDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameCompressedDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameCompressedMd5QueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/compressed-md5', params, params2] as const
}

export function getSeriesIdAttachmentsNameCompressedMd5QueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSeriesIdAttachmentsNameCompressedMd5QueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameCompressedMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameCompressedMd5<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSeriesIdAttachmentsNameCompressedMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameCompressedMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameCompressedSizeQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/compressed-size', params, params2] as const
}

export function getSeriesIdAttachmentsNameCompressedSizeQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameCompressedSizeQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameCompressedSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameCompressedSize<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSeriesIdAttachmentsNameCompressedSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameCompressedSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameDataQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/data', params, params2] as const
}

export function getSeriesIdAttachmentsNameDataQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameDataQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameData<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdAttachmentsNameDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameInfoQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/info', params, params2] as const
}

export function getSeriesIdAttachmentsNameInfoQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameInfoQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameInfoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameInfo<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdAttachmentsNameInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameIsCompressedQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/is-compressed', params, params2] as const
}

export function getSeriesIdAttachmentsNameIsCompressedQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSeriesIdAttachmentsNameIsCompressedQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameIsCompressedQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameIsCompressed<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSeriesIdAttachmentsNameIsCompressedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameIsCompressedQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameMd5QueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/md5', params, params2] as const
}

export function getSeriesIdAttachmentsNameMd5QueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameMd5QueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameMd5<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdAttachmentsNameMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdAttachmentsNameSizeQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
) {
  return ['series', '/series/{id}/attachments/{name}/size', params, params2] as const
}

export function getSeriesIdAttachmentsNameSizeQueryOptions<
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdAttachmentsNameSizeQueryKey>
  >({
    queryKey: getSeriesIdAttachmentsNameSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .attachments(params2)
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdAttachmentsNameSize<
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
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdAttachmentsNameSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.series>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdAttachmentsNameSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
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
        .series(params)
        .attachments(params2)
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdAttachmentsNameUncompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['uncompress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdAttachmentsNameUncompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['attachments']>[0],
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
        .series(params)
        .attachments(params2)
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdAttachmentsNameVerifyMd5<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['attachments']>['verify-md5']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdAttachmentsNameVerifyMd5MutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdInstancesQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/instances', params, keyArgs] as const
}

export function getSeriesIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdInstancesQueryKey>
  >({
    queryKey: getSeriesIdInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdInstancesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSeriesIdInstancesTagsQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['instances-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/instances-tags', params, keyArgs] as const
}

export function getSeriesIdInstancesTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['instances-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdInstancesTagsQueryKey>
  >({
    queryKey: getSeriesIdInstancesTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        ['instances-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdInstancesTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdInstancesTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['instances-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdInstancesTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdMediaQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/media', params, keyArgs] as const
}

export function getSeriesIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdMediaQueryKey>
  >({
    queryKey: getSeriesIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdMediaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.series>[0]) {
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
      const { data, error } = await client.series(params).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdMediaMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdMetadataQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/metadata', params, keyArgs] as const
}

export function getSeriesIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdMetadataQueryKey>
  >({
    queryKey: getSeriesIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdMetadataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSeriesIdMetadataNameQueryKey(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['metadata']>[0],
) {
  return ['series', '/series/{id}/metadata/{name}', params, params2] as const
}

export function getSeriesIdMetadataNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['metadata']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdMetadataNameQueryKey>
  >({
    queryKey: getSeriesIdMetadataNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdMetadataNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.series>['metadata']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdMetadataNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['metadata']>[0],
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
      const { data, error } = await client.series(params).metadata(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSeriesIdMetadataName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSeriesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.series>[0],
  params2: Parameters<ReturnType<typeof client.series>['metadata']>[0],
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
      const { data, error } = await client.series(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSeriesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.series>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  params2: () => Parameters<ReturnType<typeof client.series>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSeriesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.series>[0]) {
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
      const { data, error } = await client.series(params).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdModifyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdModuleQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/module', params, keyArgs] as const
}

export function getSeriesIdModuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['module']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdModuleQueryKey>
  >({
    queryKey: getSeriesIdModuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdModuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['module']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdModuleQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSeriesIdNumpyQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['numpy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/numpy', params, keyArgs] as const
}

export function getSeriesIdNumpyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['numpy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdNumpyQueryKey>
  >({
    queryKey: getSeriesIdNumpyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .numpy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdNumpy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['numpy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdNumpyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['numpy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdNumpyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSeriesIdOrderedSlicesQueryKey(params: Parameters<typeof client.series>[0]) {
  return ['series', '/series/{id}/ordered-slices', params] as const
}

export function getSeriesIdOrderedSlicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['ordered-slices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdOrderedSlicesQueryKey>
  >({
    queryKey: getSeriesIdOrderedSlicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        ['ordered-slices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdOrderedSlices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['ordered-slices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdOrderedSlicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['ordered-slices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdOrderedSlicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdPatientQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/patient', params, keyArgs] as const
}

export function getSeriesIdPatientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['patient']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdPatientQueryKey>
  >({
    queryKey: getSeriesIdPatientQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .patient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdPatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdPatientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['patient']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdPatientQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.series>[0]) {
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
      const { data, error } = await client.series(params).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSeriesIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesIdReconstructMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSeriesIdSharedTagsQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['shared-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/shared-tags', params, keyArgs] as const
}

export function getSeriesIdSharedTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['shared-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdSharedTagsQueryKey>
  >({
    queryKey: getSeriesIdSharedTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        ['shared-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdSharedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdSharedTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['shared-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdSharedTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdStatisticsQueryKey(params: Parameters<typeof client.series>[0]) {
  return ['series', '/series/{id}/statistics', params] as const
}

export function getSeriesIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdStatisticsQueryKey>
  >({
    queryKey: getSeriesIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSeriesIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSeriesIdStudyQueryKey(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/{id}/study', params, keyArgs] as const
}

export function getSeriesIdStudyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['study']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesIdStudyQueryKey>
  >({
    queryKey: getSeriesIdStudyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSeriesIdStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['study']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesIdStudyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['study']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesIdStudyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStatisticsQueryKey() {
  return ['statistics', '/statistics'] as const
}

export function getStatisticsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(options?: Parameters<typeof client.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsQueryKey>
  >({
    queryKey: getStatisticsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStorageCommitmentIdQueryKey(
  params: Parameters<(typeof client)['storage-commitment']>[0],
) {
  return ['storage-commitment', '/storage-commitment/{id}', params] as const
}

export function getStorageCommitmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['storage-commitment']>[0],
  options?: Parameters<ReturnType<(typeof client)['storage-commitment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageCommitmentIdQueryKey>
  >({
    queryKey: getStorageCommitmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['storage-commitment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStorageCommitmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['storage-commitment']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['storage-commitment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStorageCommitmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['storage-commitment']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStorageCommitmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client)['storage-commitment']>[0]) {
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
      const { data, error } = await client['storage-commitment'](params).remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStorageCommitmentIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['storage-commitment']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['storage-commitment']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStorageCommitmentIdRemoveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesQueryKey(options?: Parameters<typeof client.studies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies', keyArgs] as const
}

export function getStudiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.studies.get>>['error'], null>,
>(options?: Parameters<typeof client.studies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesQueryKey>
  >({
    queryKey: getStudiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.studies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStudies<
  TData = Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.studies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.studies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.studies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStudiesIdQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}', params, keyArgs] as const
}

export function getStudiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdQueryKey>
  >({
    queryKey: getStudiesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteStudiesIdMutationKey() {
  return ['studies', '/studies/{id}', 'DELETE'] as const
}

export function getDeleteStudiesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStudiesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studies>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteStudiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).anonymize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdAnonymize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdAnonymizeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdArchiveQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['archive']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/archive', params, keyArgs] as const
}

export function getStudiesIdArchiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['archive']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdArchiveQueryKey>
  >({
    queryKey: getStudiesIdArchiveQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdArchiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['archive']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdArchiveQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdArchiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/attachments', params, keyArgs] as const
}

export function getStudiesIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}', params, params2] as const
}

export function getStudiesIdAttachmentsNameQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsName<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdAttachmentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.studies>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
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
      const { data, error } = await client.studies(params).attachments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStudiesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutStudiesIdAttachmentsNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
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
        .studies(params)
        .attachments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStudiesIdAttachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteStudiesIdAttachmentsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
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
        .studies(params)
        .attachments(params2)
        .compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdAttachmentsNameCompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['compress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdAttachmentsNameCompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameCompressedDataQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/compressed-data', params, params2] as const
}

export function getStudiesIdAttachmentsNameCompressedDataQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameCompressedDataQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameCompressedDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        ['compressed-data'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameCompressedData<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameCompressedDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameCompressedDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameCompressedMd5QueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/compressed-md5', params, params2] as const
}

export function getStudiesIdAttachmentsNameCompressedMd5QueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameCompressedMd5QueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameCompressedMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        ['compressed-md5'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameCompressedMd5<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameCompressedMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameCompressedMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameCompressedSizeQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/compressed-size', params, params2] as const
}

export function getStudiesIdAttachmentsNameCompressedSizeQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameCompressedSizeQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameCompressedSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        ['compressed-size'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameCompressedSize<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameCompressedSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['compressed-size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameCompressedSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameDataQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/data', params, params2] as const
}

export function getStudiesIdAttachmentsNameDataQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameDataQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameDataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameData<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameDataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameInfoQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/info', params, params2] as const
}

export function getStudiesIdAttachmentsNameInfoQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameInfoQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameInfoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        .info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameInfo<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameIsCompressedQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/is-compressed', params, params2] as const
}

export function getStudiesIdAttachmentsNameIsCompressedQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getStudiesIdAttachmentsNameIsCompressedQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameIsCompressedQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        ['is-compressed'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameIsCompressed<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameIsCompressedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['is-compressed']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameIsCompressedQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameMd5QueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/md5', params, params2] as const
}

export function getStudiesIdAttachmentsNameMd5QueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameMd5QueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameMd5QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        .md5.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameMd5<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdAttachmentsNameMd5QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['md5']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameMd5QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdAttachmentsNameSizeQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
) {
  return ['studies', '/studies/{id}/attachments/{name}/size', params, params2] as const
}

export function getStudiesIdAttachmentsNameSizeQueryOptions<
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdAttachmentsNameSizeQueryKey>
  >({
    queryKey: getStudiesIdAttachmentsNameSizeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .attachments(params2)
        .size.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdAttachmentsNameSize<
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
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStudiesIdAttachmentsNameSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.studies>['attachments']>['size']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdAttachmentsNameSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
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
        .studies(params)
        .attachments(params2)
        .uncompress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdAttachmentsNameUncompress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['uncompress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdAttachmentsNameUncompressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['attachments']>[0],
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
        .studies(params)
        .attachments(params2)
        ['verify-md5'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdAttachmentsNameVerifyMd5<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['attachments']>['verify-md5']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdAttachmentsNameVerifyMd5MutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdInstancesQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/instances', params, keyArgs] as const
}

export function getStudiesIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdInstancesQueryKey>
  >({
    queryKey: getStudiesIdInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdInstancesTagsQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['instances-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/instances-tags', params, keyArgs] as const
}

export function getStudiesIdInstancesTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['instances-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdInstancesTagsQueryKey>
  >({
    queryKey: getStudiesIdInstancesTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        ['instances-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdInstancesTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['instances-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdInstancesTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['instances-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdInstancesTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdMediaQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/media', params, keyArgs] as const
}

export function getStudiesIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdMediaQueryKey>
  >({
    queryKey: getStudiesIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdMediaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdMediaMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdMergeMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdMetadataQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/metadata', params, keyArgs] as const
}

export function getStudiesIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdMetadataQueryKey>
  >({
    queryKey: getStudiesIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdMetadataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStudiesIdMetadataNameQueryKey(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['metadata']>[0],
) {
  return ['studies', '/studies/{id}/metadata/{name}', params, params2] as const
}

export function getStudiesIdMetadataNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['metadata']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdMetadataNameQueryKey>
  >({
    queryKey: getStudiesIdMetadataNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdMetadataName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdMetadataNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.studies>['metadata']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdMetadataNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['metadata']>[0],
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
      const { data, error } = await client.studies(params).metadata(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStudiesIdMetadataName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutStudiesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.studies>[0],
  params2: Parameters<ReturnType<typeof client.studies>['metadata']>[0],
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
      const { data, error } = await client.studies(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStudiesIdMetadataName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.studies>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  params2: () => Parameters<ReturnType<typeof client.studies>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteStudiesIdMetadataNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdModifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdModuleQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['module']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/module', params, keyArgs] as const
}

export function getStudiesIdModuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['module']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdModuleQueryKey>
  >({
    queryKey: getStudiesIdModuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .module.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdModule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['module']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdModuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['module']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdModuleQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStudiesIdModulePatientQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['module-patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/module-patient', params, keyArgs] as const
}

export function getStudiesIdModulePatientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['module-patient']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdModulePatientQueryKey>
  >({
    queryKey: getStudiesIdModulePatientQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        ['module-patient'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdModulePatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['module-patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdModulePatientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['module-patient']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdModulePatientQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStudiesIdPatientQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['patient']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/patient', params, keyArgs] as const
}

export function getStudiesIdPatientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['patient']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdPatientQueryKey>
  >({
    queryKey: getStudiesIdPatientQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .patient.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdPatient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['patient']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdPatientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['patient']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdPatientQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).reconstruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdReconstruct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['reconstruct']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdReconstructMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdSeriesQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/series', params, keyArgs] as const
}

export function getStudiesIdSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdSeriesQueryKey>
  >({
    queryKey: getStudiesIdSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['series']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiesIdSeriesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStudiesIdSharedTagsQueryKey(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['shared-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['studies', '/studies/{id}/shared-tags', params, keyArgs] as const
}

export function getStudiesIdSharedTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['shared-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdSharedTagsQueryKey>
  >({
    queryKey: getStudiesIdSharedTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        ['shared-tags'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdSharedTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['shared-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdSharedTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['shared-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdSharedTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.studies>[0]) {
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
      const { data, error } = await client.studies(params).split.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStudiesIdSplit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['split']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStudiesIdSplitMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiesIdStatisticsQueryKey(params: Parameters<typeof client.studies>[0]) {
  return ['studies', '/studies/{id}/statistics', params] as const
}

export function getStudiesIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.studies>[0],
  options?: Parameters<ReturnType<typeof client.studies>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiesIdStatisticsQueryKey>
  >({
    queryKey: getStudiesIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studies(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.studies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studies>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiesIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studies>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiesIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSystemQueryKey() {
  return ['system', '/system'] as const
}

export function getSystemQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.get>>['error'], null>,
>(options?: Parameters<typeof client.system.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemQueryKey>
  >({
    queryKey: getSystemQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystem<
  TData = Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getToolsQueryKey() {
  return ['tools', '/tools'] as const
}

export function getToolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(options?: Parameters<typeof client.tools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsQueryKey>
  >({
    queryKey: getToolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getToolsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getToolsAcceptedTransferSyntaxesQueryKey() {
  return ['tools', '/tools/accepted-transfer-syntaxes'] as const
}

export function getToolsAcceptedTransferSyntaxesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsAcceptedTransferSyntaxesQueryKey>
  >({
    queryKey: getToolsAcceptedTransferSyntaxesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['accepted-transfer-syntaxes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsAcceptedTransferSyntaxes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsAcceptedTransferSyntaxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['accepted-transfer-syntaxes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getToolsAcceptedTransferSyntaxesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutToolsAcceptedTransferSyntaxes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['accepted-transfer-syntaxes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsAcceptedTransferSyntaxesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsBulkAnonymize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-anonymize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsBulkAnonymizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsBulkContent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsBulkContentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsBulkDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsBulkDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsBulkModify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['bulk-modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsBulkModifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsCreateArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsCreateArchiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsCreateDicom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-dicom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsCreateDicomMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsCreateMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsCreateMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsCreateMediaExtended<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['create-media-extended']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsCreateMediaExtendedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsDefaultEncodingQueryKey() {
  return ['tools', '/tools/default-encoding'] as const
}

export function getToolsDefaultEncodingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['default-encoding']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsDefaultEncodingQueryKey>
  >({
    queryKey: getToolsDefaultEncodingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['default-encoding'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsDefaultEncoding<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['default-encoding']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsDefaultEncodingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['default-encoding']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsDefaultEncodingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsDefaultEncoding<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['default-encoding']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsDefaultEncodingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsDicomConformanceQueryKey() {
  return ['tools', '/tools/dicom-conformance'] as const
}

export function getToolsDicomConformanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['dicom-conformance']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsDicomConformanceQueryKey>
  >({
    queryKey: getToolsDicomConformanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['dicom-conformance'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsDicomConformance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['dicom-conformance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsDicomConformanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['dicom-conformance']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsDicomConformanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostToolsDicomEcho<
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['dicom-echo']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsDicomEchoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsExecuteScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['execute-script']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsExecuteScriptMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsFind<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.find.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.find.post>[0]
            options?: Parameters<typeof client.tools.find.post>[1]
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
    const mutationDefaults = getPostToolsFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsGenerateUidQueryKey(
  options: Parameters<(typeof client.tools)['generate-uid']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/generate-uid', keyArgs] as const
}

export function getToolsGenerateUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.tools)['generate-uid']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsGenerateUidQueryKey>
  >({
    queryKey: getToolsGenerateUidQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['generate-uid'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsGenerateUid<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['generate-uid']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsGenerateUidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.tools)['generate-uid']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getToolsGenerateUidQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostToolsInvalidateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['invalidate-tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsInvalidateTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelQueryKey() {
  return ['tools', '/tools/log-level'] as const
}

export function getToolsLogLevelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.tools)['log-level']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelQueryKey>
  >({
    queryKey: getToolsLogLevelQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevel<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevel<
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['log-level']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelDicomQueryKey() {
  return ['tools', '/tools/log-level-dicom'] as const
}

export function getToolsLogLevelDicomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-dicom']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelDicomQueryKey>
  >({
    queryKey: getToolsLogLevelDicomQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-dicom'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelDicom<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelDicomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-dicom']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelDicomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelDicom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-dicom']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelDicomMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelGenericQueryKey() {
  return ['tools', '/tools/log-level-generic'] as const
}

export function getToolsLogLevelGenericQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-generic']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelGenericQueryKey>
  >({
    queryKey: getToolsLogLevelGenericQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-generic'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelGeneric<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-generic']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelGenericQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-generic']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelGenericQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelGeneric<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-generic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelGenericMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelHttpQueryKey() {
  return ['tools', '/tools/log-level-http'] as const
}

export function getToolsLogLevelHttpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-http']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelHttpQueryKey>
  >({
    queryKey: getToolsLogLevelHttpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-http'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelHttp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-http']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelHttpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-http']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelHttpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelHttp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-http']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelHttpMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelJobsQueryKey() {
  return ['tools', '/tools/log-level-jobs'] as const
}

export function getToolsLogLevelJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelJobsQueryKey>
  >({
    queryKey: getToolsLogLevelJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-jobs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelLuaQueryKey() {
  return ['tools', '/tools/log-level-lua'] as const
}

export function getToolsLogLevelLuaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-lua']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelLuaQueryKey>
  >({
    queryKey: getToolsLogLevelLuaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-lua'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelLua<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-lua']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelLuaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-lua']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelLuaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelLua<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-lua']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelLuaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelPluginsQueryKey() {
  return ['tools', '/tools/log-level-plugins'] as const
}

export function getToolsLogLevelPluginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-plugins']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelPluginsQueryKey>
  >({
    queryKey: getToolsLogLevelPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-plugins'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelPlugins<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelPluginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-plugins']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelPlugins<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-plugins']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelPluginsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsLogLevelSqliteQueryKey() {
  return ['tools', '/tools/log-level-sqlite'] as const
}

export function getToolsLogLevelSqliteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['log-level-sqlite']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsLogLevelSqliteQueryKey>
  >({
    queryKey: getToolsLogLevelSqliteQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['log-level-sqlite'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsLogLevelSqlite<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsLogLevelSqliteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['log-level-sqlite']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsLogLevelSqliteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsLogLevelSqlite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['log-level-sqlite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsLogLevelSqliteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsLookup<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.lookup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.lookup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.lookup.post>[0]
            options?: Parameters<typeof client.tools.lookup.post>[1]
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
    const mutationDefaults = getPostToolsLookupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsMetricsQueryKey() {
  return ['tools', '/tools/metrics'] as const
}

export function getToolsMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.tools.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsMetricsQueryKey>
  >({
    queryKey: getToolsMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tools.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getToolsMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutToolsMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.metrics.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.metrics.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tools.metrics.put>[0]
            options?: Parameters<typeof client.tools.metrics.put>[1]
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
    const mutationDefaults = getPutToolsMetricsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsMetricsPrometheusQueryKey() {
  return ['tools', '/tools/metrics-prometheus'] as const
}

export function getToolsMetricsPrometheusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['metrics-prometheus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsMetricsPrometheusQueryKey>
  >({
    queryKey: getToolsMetricsPrometheusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['metrics-prometheus'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsMetricsPrometheus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['metrics-prometheus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsMetricsPrometheusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['metrics-prometheus']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsMetricsPrometheusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getToolsNowQueryKey() {
  return ['tools', '/tools/now'] as const
}

export function getToolsNowQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.now.get>>['error'], null>,
>(options?: Parameters<typeof client.tools.now.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsNowQueryKey>
  >({
    queryKey: getToolsNowQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools.now.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsNow<
  TData = Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.now.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tools.now.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getToolsNowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.now.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsNowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getToolsNowLocalQueryKey() {
  return ['tools', '/tools/now-local'] as const
}

export function getToolsNowLocalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.tools)['now-local']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsNowLocalQueryKey>
  >({
    queryKey: getToolsNowLocalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['now-local'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsNowLocal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['now-local']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsNowLocalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['now-local']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getToolsNowLocalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostToolsReconstruct<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.reconstruct.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostToolsReconstructMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.reset.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tools.reset.post>[0]
            options?: Parameters<typeof client.tools.reset.post>[1]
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
    const mutationDefaults = getPostToolsResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostToolsShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.tools.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tools.shutdown.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tools.shutdown.post>[0]
            options?: Parameters<typeof client.tools.shutdown.post>[1]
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
    const mutationDefaults = getPostToolsShutdownMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getToolsUnknownSopClassAcceptedQueryKey() {
  return ['tools', '/tools/unknown-sop-class-accepted'] as const
}

export function getToolsUnknownSopClassAcceptedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsUnknownSopClassAcceptedQueryKey>
  >({
    queryKey: getToolsUnknownSopClassAcceptedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools['unknown-sop-class-accepted'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToolsUnknownSopClassAccepted<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getToolsUnknownSopClassAcceptedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tools)['unknown-sop-class-accepted']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getToolsUnknownSopClassAcceptedQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutToolsUnknownSopClassAccepted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tools)['unknown-sop-class-accepted']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutToolsUnknownSopClassAcceptedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
