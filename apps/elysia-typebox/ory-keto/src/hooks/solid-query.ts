import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getNamespacesKey() {
  return ['namespaces'] as const
}

export function getOplKey() {
  return ['opl'] as const
}

export function getRelationTuplesKey() {
  return ['relation-tuples'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getPutAdminRelationTuplesMutationKey() {
  return ['admin', '/admin/relation-tuples', 'PUT'] as const
}

export function getPutAdminRelationTuplesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['relation-tuples']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['relation-tuples']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['relation-tuples']['put']>[0]
      options?: Parameters<(typeof client.admin)['relation-tuples']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminRelationTuplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['relation-tuples'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminRelationTuples<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['relation-tuples']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['relation-tuples']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin)['relation-tuples']['put']>[0]
            options?: Parameters<(typeof client.admin)['relation-tuples']['put']>[1]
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
    const mutationDefaults = getPutAdminRelationTuplesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminRelationTuplesMutationKey() {
  return ['admin', '/admin/relation-tuples', 'DELETE'] as const
}

export function getDeleteAdminRelationTuplesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['relation-tuples']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['relation-tuples']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.admin)['relation-tuples']['delete']>[0]
      options?: Parameters<(typeof client.admin)['relation-tuples']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRelationTuplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['relation-tuples'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminRelationTuples<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['relation-tuples']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['relation-tuples']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.admin)['relation-tuples']['delete']>[0]
            options?: Parameters<(typeof client.admin)['relation-tuples']['delete']>[1]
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
    const mutationDefaults = getDeleteAdminRelationTuplesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAdminRelationTuplesMutationKey() {
  return ['admin', '/admin/relation-tuples', 'PATCH'] as const
}

export function getPatchAdminRelationTuplesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['relation-tuples']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['relation-tuples']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['relation-tuples']['patch']>[0]
      options?: Parameters<(typeof client.admin)['relation-tuples']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminRelationTuplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['relation-tuples'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAdminRelationTuples<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['relation-tuples']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['relation-tuples']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin)['relation-tuples']['patch']>[0]
            options?: Parameters<(typeof client.admin)['relation-tuples']['patch']>[1]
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
    const mutationDefaults = getPatchAdminRelationTuplesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHealthAliveQueryKey() {
  return ['health', '/health/alive'] as const
}

export function getHealthAliveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(options?: Parameters<typeof client.health.alive.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthAliveQueryKey>
  >({
    queryKey: getHealthAliveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.alive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthAliveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthAliveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.health.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthReadyQueryKey>
  >({
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNamespacesQueryKey() {
  return ['namespaces', '/namespaces'] as const
}

export function getNamespacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesQueryKey>
  >({
    queryKey: getNamespacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNamespaces<
  TData = Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.namespaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNamespacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.namespaces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNamespacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOplSyntaxCheckMutationKey() {
  return ['opl', '/opl/syntax/check', 'POST'] as const
}

export function getPostOplSyntaxCheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.opl.syntax.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.opl.syntax.check.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.opl.syntax.check.post>[0]
      options?: Parameters<typeof client.opl.syntax.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOplSyntaxCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.opl.syntax.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOplSyntaxCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.opl.syntax.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.opl.syntax.check.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.opl.syntax.check.post>[0]
            options?: Parameters<typeof client.opl.syntax.check.post>[1]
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
    const mutationDefaults = getPostOplSyntaxCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRelationTuplesQueryKey(
  options?: Parameters<(typeof client)['relation-tuples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation-tuples', '/relation-tuples', keyArgs] as const
}

export function getRelationTuplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['relation-tuples']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['relation-tuples']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationTuplesQueryKey>
  >({
    queryKey: getRelationTuplesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['relation-tuples'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationTuples<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['relation-tuples']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationTuplesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['relation-tuples']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelationTuplesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRelationTuplesBatchCheckMutationKey() {
  return ['relation-tuples', '/relation-tuples/batch/check', 'POST'] as const
}

export function getPostRelationTuplesBatchCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['batch']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['batch']['check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['relation-tuples']['batch']['check']['post']>[0]
      options?: Parameters<(typeof client)['relation-tuples']['batch']['check']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRelationTuplesBatchCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['relation-tuples'].batch.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRelationTuplesBatchCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['batch']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['batch']['check']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['relation-tuples']['batch']['check']['post']>[0]
            options?: Parameters<(typeof client)['relation-tuples']['batch']['check']['post']>[1]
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
    const mutationDefaults = getPostRelationTuplesBatchCheckMutationOptions<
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

export function getRelationTuplesCheckQueryKey(
  options?: Parameters<(typeof client)['relation-tuples']['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation-tuples', '/relation-tuples/check', keyArgs] as const
}

export function getRelationTuplesCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['relation-tuples']['check']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationTuplesCheckQueryKey>
  >({
    queryKey: getRelationTuplesCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['relation-tuples'].check.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationTuplesCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationTuplesCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['relation-tuples']['check']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelationTuplesCheckQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRelationTuplesCheckMutationKey() {
  return ['relation-tuples', '/relation-tuples/check', 'POST'] as const
}

export function getPostRelationTuplesCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['relation-tuples']['check']['post']>[0]
      options?: Parameters<(typeof client)['relation-tuples']['check']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRelationTuplesCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['relation-tuples'].check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRelationTuplesCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['check']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['relation-tuples']['check']['post']>[0]
            options?: Parameters<(typeof client)['relation-tuples']['check']['post']>[1]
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
    const mutationDefaults = getPostRelationTuplesCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRelationTuplesCheckOpenapiQueryKey(
  options?: Parameters<(typeof client)['relation-tuples']['check']['openapi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation-tuples', '/relation-tuples/check/openapi', keyArgs] as const
}

export function getRelationTuplesCheckOpenapiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['relation-tuples']['check']['openapi']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationTuplesCheckOpenapiQueryKey>
  >({
    queryKey: getRelationTuplesCheckOpenapiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['relation-tuples'].check.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationTuplesCheckOpenapi<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationTuplesCheckOpenapiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['relation-tuples']['check']['openapi']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelationTuplesCheckOpenapiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRelationTuplesCheckOpenapiMutationKey() {
  return ['relation-tuples', '/relation-tuples/check/openapi', 'POST'] as const
}

export function getPostRelationTuplesCheckOpenapiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['relation-tuples']['check']['openapi']['post']>[0]
      options?: Parameters<(typeof client)['relation-tuples']['check']['openapi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRelationTuplesCheckOpenapiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['relation-tuples'].check.openapi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRelationTuplesCheckOpenapi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['check']['openapi']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['relation-tuples']['check']['openapi']['post']>[0]
            options?: Parameters<(typeof client)['relation-tuples']['check']['openapi']['post']>[1]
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
    const mutationDefaults = getPostRelationTuplesCheckOpenapiMutationOptions<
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

export function getRelationTuplesExpandQueryKey(
  options: Parameters<(typeof client)['relation-tuples']['expand']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation-tuples', '/relation-tuples/expand', keyArgs] as const
}

export function getRelationTuplesExpandQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['expand']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['expand']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['relation-tuples']['expand']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['relation-tuples']['expand']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationTuplesExpandQueryKey>
  >({
    queryKey: getRelationTuplesExpandQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['relation-tuples'].expand.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationTuplesExpand<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['relation-tuples']['expand']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['relation-tuples']['expand']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['relation-tuples']['expand']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationTuplesExpandQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['relation-tuples']['expand']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRelationTuplesExpandQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
