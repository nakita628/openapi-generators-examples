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

export function getApisAppsV1IndexQueryKey() {
  return ['apis', '/apis/apps/v1/'] as const
}

export function getApisAppsV1IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.apps.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1IndexQueryKey>
  >({
    queryKey: getApisAppsV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1IndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1ControllerrevisionsQueryKey() {
  return ['apis', '/apis/apps/v1/controllerrevisions'] as const
}

export function getApisAppsV1ControllerrevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.apps.v1.controllerrevisions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1ControllerrevisionsQueryKey>
  >({
    queryKey: getApisAppsV1ControllerrevisionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.controllerrevisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1Controllerrevisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1ControllerrevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.controllerrevisions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1ControllerrevisionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1DaemonsetsQueryKey() {
  return ['apis', '/apis/apps/v1/daemonsets'] as const
}

export function getApisAppsV1DaemonsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.apps.v1.daemonsets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1DaemonsetsQueryKey>
  >({
    queryKey: getApisAppsV1DaemonsetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.daemonsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1Daemonsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1DaemonsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.daemonsets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1DaemonsetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1DeploymentsQueryKey() {
  return ['apis', '/apis/apps/v1/deployments'] as const
}

export function getApisAppsV1DeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.apps.v1.deployments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1DeploymentsQueryKey>
  >({
    queryKey: getApisAppsV1DeploymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1Deployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1DeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.deployments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1DeploymentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
    params,
    keyArgs,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceControllerrevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceControllerrevisions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceControllerrevisionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAppsV1NamespacesNamespaceControllerrevisionsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/controllerrevisions', 'POST'] as const
}

export function getPostApisAppsV1NamespacesNamespaceControllerrevisionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAppsV1NamespacesNamespaceControllerrevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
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
    const mutationDefaults = getPostApisAppsV1NamespacesNamespaceControllerrevisionsMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/controllerrevisions', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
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
      getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
      getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
      getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .controllerrevisions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
      getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets', params, keyArgs] as const
}

export function getApisAppsV1NamespacesNamespaceDaemonsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDaemonsets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDaemonsetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAppsV1NamespacesNamespaceDaemonsetsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets', 'POST'] as const
}

export function getPostApisAppsV1NamespacesNamespaceDaemonsetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAppsV1NamespacesNamespaceDaemonsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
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
    const mutationDefaults = getPostApisAppsV1NamespacesNamespaceDaemonsetsMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceDaemonsetsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceDaemonsetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceDaemonsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDaemonsetsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDaemonsetsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceDaemonsetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceDaemonsetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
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
    const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .daemonsets(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
      getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDeploymentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAppsV1NamespacesNamespaceDeploymentsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments', 'POST'] as const
}

export function getPostApisAppsV1NamespacesNamespaceDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAppsV1NamespacesNamespaceDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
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
    const mutationDefaults = getPostApisAppsV1NamespacesNamespaceDeploymentsMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceDeploymentsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDeploymentsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDeploymentsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDeploymentsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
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
    const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['scale']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['scale']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['put']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['scale']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['scale']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['scale']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['patch']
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
      getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
      getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .deployments(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
      getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets', params, keyArgs] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceReplicasetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceReplicasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceReplicasetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAppsV1NamespacesNamespaceReplicasetsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets', 'POST'] as const
}

export function getPostApisAppsV1NamespacesNamespaceReplicasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAppsV1NamespacesNamespaceReplicasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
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
    const mutationDefaults = getPostApisAppsV1NamespacesNamespaceReplicasetsMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceReplicasetsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceReplicasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceReplicasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceReplicasetsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceReplicasetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceReplicasetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceReplicasetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceReplicasetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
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
    const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['scale']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['scale']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['put']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['scale']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['scale']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['scale']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['patch']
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
      getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
      getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .replicasets(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
      getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets', params, keyArgs] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceStatefulsets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceStatefulsetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAppsV1NamespacesNamespaceStatefulsetsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets', 'POST'] as const
}

export function getPostApisAppsV1NamespacesNamespaceStatefulsetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAppsV1NamespacesNamespaceStatefulsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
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
    const mutationDefaults = getPostApisAppsV1NamespacesNamespaceStatefulsetsMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceStatefulsetsMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceStatefulsetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.apps.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceStatefulsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceStatefulsetsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceStatefulsetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceStatefulsetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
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
    const mutationDefaults = getPutApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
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

export function getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}', 'DELETE'] as const
}

export function getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
    const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}', 'PATCH'] as const
}

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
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
    const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['scale']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['scale']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['scale']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['scale']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['put']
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
      getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    'PATCH',
  ] as const
}

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['scale']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['patch']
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
      getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey>
  >({
    queryKey: getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status', 'PUT'] as const
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
      getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationOptions<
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

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(params)
        .statefulsets(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
      getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationOptions<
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

export function getApisAppsV1ReplicasetsQueryKey() {
  return ['apis', '/apis/apps/v1/replicasets'] as const
}

export function getApisAppsV1ReplicasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.apps.v1.replicasets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1ReplicasetsQueryKey>
  >({
    queryKey: getApisAppsV1ReplicasetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.replicasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1Replicasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1ReplicasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.replicasets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1ReplicasetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1StatefulsetsQueryKey() {
  return ['apis', '/apis/apps/v1/statefulsets'] as const
}

export function getApisAppsV1StatefulsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.apps.v1.statefulsets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1StatefulsetsQueryKey>
  >({
    queryKey: getApisAppsV1StatefulsetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.statefulsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1Statefulsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1StatefulsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.statefulsets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1StatefulsetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1WatchControllerrevisionsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/controllerrevisions'] as const
}

export function getApisAppsV1WatchControllerrevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.apps.v1.watch.controllerrevisions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchControllerrevisionsQueryKey>
  >({
    queryKey: getApisAppsV1WatchControllerrevisionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch.controllerrevisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchControllerrevisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchControllerrevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.controllerrevisions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchControllerrevisionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchDaemonsetsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/daemonsets'] as const
}

export function getApisAppsV1WatchDaemonsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.apps.v1.watch.daemonsets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchDaemonsetsQueryKey>
  >({
    queryKey: getApisAppsV1WatchDaemonsetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch.daemonsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchDaemonsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchDaemonsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.daemonsets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1WatchDaemonsetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1WatchDeploymentsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/deployments'] as const
}

export function getApisAppsV1WatchDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.apps.v1.watch.deployments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchDeploymentsQueryKey>
  >({
    queryKey: getApisAppsV1WatchDeploymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchDeployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.deployments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1WatchDeploymentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions', params] as const
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .controllerrevisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceControllerrevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.apps.v1.watch.namespaces
                >['controllerrevisions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
  >[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .controllerrevisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceControllerrevisionsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets', params] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .daemonsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceDaemonsets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .daemonsets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceDaemonsetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/deployments', params] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/deployments/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceDeploymentsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/replicasets', params] as const
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .replicasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceReplicasets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/replicasets/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .replicasets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceReplicasetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets', params] as const
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .statefulsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceStatefulsets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets/{name}',
    params,
    params2,
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey>
  >({
    queryKey: getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(params)
        .statefulsets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchNamespacesNamespaceStatefulsetsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApisAppsV1WatchReplicasetsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/replicasets'] as const
}

export function getApisAppsV1WatchReplicasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.apps.v1.watch.replicasets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchReplicasetsQueryKey>
  >({
    queryKey: getApisAppsV1WatchReplicasetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch.replicasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchReplicasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchReplicasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.replicasets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1WatchReplicasetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApisAppsV1WatchStatefulsetsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/statefulsets'] as const
}

export function getApisAppsV1WatchStatefulsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.apps.v1.watch.statefulsets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAppsV1WatchStatefulsetsQueryKey>
  >({
    queryKey: getApisAppsV1WatchStatefulsetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.apps.v1.watch.statefulsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAppsV1WatchStatefulsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAppsV1WatchStatefulsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.statefulsets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApisAppsV1WatchStatefulsetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
