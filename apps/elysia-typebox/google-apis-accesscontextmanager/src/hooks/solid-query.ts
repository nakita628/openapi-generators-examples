import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaAccessPoliciesQueryKey(
  options?: Parameters<typeof client.v1beta.accessPolicies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/accessPolicies', keyArgs] as const
}

export function getV1betaAccessPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.accessPolicies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accessPolicies.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta.accessPolicies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.accessPolicies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaAccessPoliciesQueryKey>
  >({
    queryKey: getV1betaAccessPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta.accessPolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.accessPolicies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accessPolicies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.accessPolicies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaAccessPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accessPolicies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1betaAccessPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1betaAccessPoliciesMutationKey() {
  return ['v1beta', '/v1beta/accessPolicies', 'POST'] as const
}

export function getPostV1betaAccessPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accessPolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.accessPolicies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta.accessPolicies.post>[0]
      options?: Parameters<typeof client.v1beta.accessPolicies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccessPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta.accessPolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaAccessPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accessPolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.accessPolicies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1beta.accessPolicies.post>[0]
            options?: Parameters<typeof client.v1beta.accessPolicies.post>[1]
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
    const mutationDefaults = getPostV1betaAccessPoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1betaNameQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{name}', params, keyArgs] as const
}

export function getV1betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaNameQueryKey>
  >({
    queryKey: getV1betaNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1betaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'DELETE'] as const
}

export function getDeleteV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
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
    const mutationDefaults = getDeleteV1betaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'PATCH'] as const
}

export function getPatchV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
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
    const mutationDefaults = getPatchV1betaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1betaParentAccessLevelsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/accessLevels', params, keyArgs] as const
}

export function getV1betaParentAccessLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentAccessLevelsQueryKey>
  >({
    queryKey: getV1betaParentAccessLevelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .accessLevels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentAccessLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentAccessLevelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentAccessLevelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1betaParentAccessLevelsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/accessLevels', 'POST'] as const
}

export function getPostV1betaParentAccessLevelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentAccessLevelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).accessLevels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaParentAccessLevels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['accessLevels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['accessLevels']['post']>[1]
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
    const mutationDefaults = getPostV1betaParentAccessLevelsMutationOptions<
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

export function getV1betaParentServicePerimetersQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/servicePerimeters', params, keyArgs] as const
}

export function getV1betaParentServicePerimetersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentServicePerimetersQueryKey>
  >({
    queryKey: getV1betaParentServicePerimetersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .servicePerimeters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentServicePerimeters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentServicePerimetersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentServicePerimetersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1betaParentServicePerimetersMutationKey() {
  return ['v1beta', '/v1beta/{parent}/servicePerimeters', 'POST'] as const
}

export function getPostV1betaParentServicePerimetersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentServicePerimetersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).servicePerimeters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaParentServicePerimeters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['servicePerimeters']['post']>[1]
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
    const mutationDefaults = getPostV1betaParentServicePerimetersMutationOptions<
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
