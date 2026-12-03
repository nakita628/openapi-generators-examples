import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV2betaKey() {
  return ['v2beta'] as const
}

export function getV2betaLabelsQueryKey(options?: Parameters<typeof client.v2beta.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/labels', keyArgs] as const
}

export function getV2betaLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2beta.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.v2beta.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2beta.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaLabelsQueryKey>
  >({
    queryKey: getV2betaLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaLabels<
  TData = Extract<Awaited<ReturnType<typeof client.v2beta.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2beta.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2beta.labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2betaLabelsMutationKey() {
  return ['v2beta', '/v2beta/labels', 'POST'] as const
}

export function getPostV2betaLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2beta.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2beta.labels.post>[0]
      options?: Parameters<typeof client.v2beta.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2beta.labels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2beta.labels.post>[0]
            options?: Parameters<typeof client.v2beta.labels.post>[1]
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
    const mutationDefaults = getPostV2betaLabelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2betaLimitsLabelQueryKey(
  options?: Parameters<typeof client.v2beta.limits.label.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/limits/label', keyArgs] as const
}

export function getV2betaLimitsLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2beta.limits.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta.limits.label.get>>['error'], null>,
>(options?: Parameters<typeof client.v2beta.limits.label.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2beta.limits.label.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaLimitsLabelQueryKey>
  >({
    queryKey: getV2betaLimitsLabelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta.limits.label.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaLimitsLabel<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2beta.limits.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta.limits.label.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2beta.limits.label.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaLimitsLabelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2beta.limits.label.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaLimitsLabelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2betaNameQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{name}', params, keyArgs] as const
}

export function getV2betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaNameQueryKey>
  >({
    queryKey: getV2betaNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV2betaNameMutationKey() {
  return ['v2beta', '/v2beta/{name}', 'DELETE'] as const
}

export function getDeleteV2betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2beta>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2beta>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['delete']>[1]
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
    const mutationDefaults = getDeleteV2betaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2betaParentLocksQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['locks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/locks', params, keyArgs] as const
}

export function getV2betaParentLocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['locks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['locks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaParentLocksQueryKey>
  >({
    queryKey: getV2betaParentLocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .locks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaParentLocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['locks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaParentLocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['locks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaParentLocksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV2betaParentPermissionsQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/permissions', params, keyArgs] as const
}

export function getV2betaParentPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaParentPermissionsQueryKey>
  >({
    queryKey: getV2betaParentPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaParentPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaParentPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2betaParentPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2betaParentPermissionsMutationKey() {
  return ['v2beta', '/v2beta/{parent}/permissions', 'POST'] as const
}

export function getPostV2betaParentPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['permissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['post']>[1]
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
    const mutationDefaults = getPostV2betaParentPermissionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV2betaParentPermissionsMutationKey() {
  return ['v2beta', '/v2beta/{parent}/permissions', 'PATCH'] as const
}

export function getPatchV2betaParentPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['permissions']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2betaParentPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params).permissions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV2betaParentPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['permissions']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['permissions']['patch']>[1]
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
    const mutationDefaults = getPatchV2betaParentPermissionsMutationOptions<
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

export function getPostV2betaParentPermissionsBatchDeleteMutationKey() {
  return ['v2beta', '/v2beta/{parent}/permissions:batchDelete', 'POST'] as const
}

export function getPostV2betaParentPermissionsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentPermissionsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2beta(params)
        ['permissions:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentPermissionsBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2beta>['permissions:batchDelete']['post']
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
    const mutationDefaults = getPostV2betaParentPermissionsBatchDeleteMutationOptions<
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

export function getPostV2betaParentPermissionsBatchUpdateMutationKey() {
  return ['v2beta', '/v2beta/{parent}/permissions:batchUpdate', 'POST'] as const
}

export function getPostV2betaParentPermissionsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentPermissionsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2beta(params)
        ['permissions:batchUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentPermissionsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2beta>['permissions:batchUpdate']['post']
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
    const mutationDefaults = getPostV2betaParentPermissionsBatchUpdateMutationOptions<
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
