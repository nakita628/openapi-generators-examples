import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisPolicyV1IndexQueryKey() {
  return ['apis', '/apis/policy/v1/'] as const
}

export function getApisPolicyV1IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.policy.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.policy.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1IndexQueryKey>
  >({
    queryKey: getApisPolicyV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.policy.v1.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.policy.v1.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisPolicyV1IndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets',
    params,
    keyArgs,
  ] as const
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey>
  >({
    queryKey: getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationKey() {
  return ['apis', '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets', 'POST'] as const
}

export function getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.policy.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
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
    const mutationDefaults =
      getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationOptions<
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

export function getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationKey() {
  return ['apis', '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets', 'DELETE'] as const
}

export function getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.policy.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.policy.v1.namespaces
                >['poddisruptionbudgets']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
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
    const mutationDefaults =
      getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationOptions<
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

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    params,
    params2,
  ] as const
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey>
  >({
    queryKey: getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    'PUT',
  ] as const
}

export function getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['put']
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
    const mutationDefaults =
      getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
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

export function getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['delete']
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
    const mutationDefaults =
      getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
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

export function getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['patch']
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
    const mutationDefaults =
      getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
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

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey>
  >({
    queryKey: getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
      >['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['put']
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
    const mutationDefaults =
      getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationOptions<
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

export function getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['patch']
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
    const mutationDefaults =
      getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationOptions<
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

export function getApisPolicyV1PoddisruptionbudgetsQueryKey() {
  return ['apis', '/apis/policy/v1/poddisruptionbudgets'] as const
}

export function getApisPolicyV1PoddisruptionbudgetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.policy.v1.poddisruptionbudgets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1PoddisruptionbudgetsQueryKey>
  >({
    queryKey: getApisPolicyV1PoddisruptionbudgetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1.poddisruptionbudgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1Poddisruptionbudgets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1PoddisruptionbudgetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.policy.v1.poddisruptionbudgets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1PoddisruptionbudgetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
) {
  return [
    'apis',
    '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets',
    params,
  ] as const
}

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey>
  >({
    queryKey: getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1.watch
        .namespaces(params)
        .poddisruptionbudgets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.policy.v1.watch.namespaces
                >['poddisruptionbudgets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return [
    'apis',
    '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets/{name}',
    params,
    params2,
  ] as const
}

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey>
  >({
    queryKey: getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1.watch
        .namespaces(params)
        .poddisruptionbudgets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisPolicyV1WatchPoddisruptionbudgetsQueryKey() {
  return ['apis', '/apis/policy/v1/watch/poddisruptionbudgets'] as const
}

export function getApisPolicyV1WatchPoddisruptionbudgetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisPolicyV1WatchPoddisruptionbudgetsQueryKey>
  >({
    queryKey: getApisPolicyV1WatchPoddisruptionbudgetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.policy.v1.watch.poddisruptionbudgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisPolicyV1WatchPoddisruptionbudgets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisPolicyV1WatchPoddisruptionbudgetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisPolicyV1WatchPoddisruptionbudgetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
